package com.example.ecommerce.service;

public interface EmailService {
    void sendOrderConfirmation(String to, String orderId, double amount);

    void sendHtmlMessage(String to, String subject, String htmlBody);
}
