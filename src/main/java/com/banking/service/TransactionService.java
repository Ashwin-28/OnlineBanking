package com.banking.service;

import com.banking.dto.TransactionRequest;
import com.banking.dto.TransactionResponse;
import com.banking.model.Account;
import com.banking.model.Transaction;
import com.banking.repository.AccountRepository;
import com.banking.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TransactionService {
    
    @Autowired
    private TransactionRepository transactionRepository;
    
    @Autowired
    private AccountRepository accountRepository;
    
    @Transactional
    public TransactionResponse processTransaction(TransactionRequest request) {
        Account account = accountRepository.findByAccountNumber(request.getAccountNumber())
                .orElseThrow(() -> new RuntimeException("Account not found"));
        
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!account.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized access to account");
        }
        
        Transaction transaction = new Transaction();
        transaction.setTransactionType(request.getTransactionType());
        transaction.setAmount(request.getAmount());
        transaction.setDescription(request.getDescription() != null ? request.getDescription() : "");
        transaction.setAccount(account);
        
        switch (request.getTransactionType().toUpperCase()) {
            case "DEPOSIT":
                account.setBalance(account.getBalance().add(request.getAmount()));
                transaction.setStatus("SUCCESS");
                break;
                
            case "WITHDRAWAL":
                if (account.getBalance().compareTo(request.getAmount()) < 0) {
                    transaction.setStatus("FAILED");
                    transaction.setDescription("Insufficient funds");
                    transaction.setBalanceAfter(account.getBalance());
                    transactionRepository.save(transaction);
                    throw new RuntimeException("Insufficient funds");
                }
                account.setBalance(account.getBalance().subtract(request.getAmount()));
                transaction.setStatus("SUCCESS");
                break;
                
            case "TRANSFER":
                if (request.getToAccountNumber() == null || request.getToAccountNumber().isEmpty()) {
                    throw new RuntimeException("Destination account number is required for transfer");
                }
                
                Account toAccount = accountRepository.findByAccountNumber(request.getToAccountNumber())
                        .orElseThrow(() -> new RuntimeException("Destination account not found"));
                
                if (account.getBalance().compareTo(request.getAmount()) < 0) {
                    transaction.setStatus("FAILED");
                    transaction.setDescription("Insufficient funds");
                    transaction.setBalanceAfter(account.getBalance());
                    transactionRepository.save(transaction);
                    throw new RuntimeException("Insufficient funds");
                }
                
                account.setBalance(account.getBalance().subtract(request.getAmount()));
                toAccount.setBalance(toAccount.getBalance().add(request.getAmount()));
                transaction.setToAccountNumber(request.getToAccountNumber());
                transaction.setStatus("SUCCESS");
                
                accountRepository.save(toAccount);
                
                // Create corresponding deposit transaction for receiver
                Transaction depositTransaction = new Transaction();
                depositTransaction.setTransactionType("DEPOSIT");
                depositTransaction.setAmount(request.getAmount());
                depositTransaction.setDescription("Transfer from account " + account.getAccountNumber());
                depositTransaction.setAccount(toAccount);
                depositTransaction.setStatus("SUCCESS");
                depositTransaction.setBalanceAfter(toAccount.getBalance());
                transactionRepository.save(depositTransaction);
                break;
                
            default:
                throw new RuntimeException("Invalid transaction type");
        }
        
        transaction.setBalanceAfter(account.getBalance());
        accountRepository.save(account);
        transaction = transactionRepository.save(transaction);
        
        return mapToResponse(transaction);
    }
    
    public List<TransactionResponse> getAccountTransactions(String accountNumber) {
        Account account = accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!account.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized access to account");
        }
        
        return transactionRepository.findByAccountIdOrderByTransactionDateDesc(account.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<TransactionResponse> getAllUserTransactions() {
        // This would get all transactions for all accounts of the logged-in user
        return transactionRepository.findAll().stream()
                .filter(t -> t.getAccount().getUser().getUsername()
                        .equals(SecurityContextHolder.getContext().getAuthentication().getName()))
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    private TransactionResponse mapToResponse(Transaction transaction) {
        return new TransactionResponse(
                transaction.getId(),
                transaction.getTransactionType(),
                transaction.getAmount(),
                transaction.getTransactionDate(),
                transaction.getDescription(),
                transaction.getStatus(),
                transaction.getToAccountNumber(),
                transaction.getBalanceAfter(),
                transaction.getAccount().getAccountNumber()
        );
    }
}
