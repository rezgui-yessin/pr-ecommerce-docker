package com.example.ecommerce.service;

import com.example.ecommerce.dto.EmailRequest;

public interface EmailService {
    void sendOrderConfirmation(String to, String orderId, double amount);

    void sendHtmlMessage(String to, String subject, String htmlBody);

    void sendContactMessage(EmailRequest request);
}
