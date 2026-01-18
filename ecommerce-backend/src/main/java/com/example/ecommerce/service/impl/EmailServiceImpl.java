package com.example.ecommerce.service.impl;

import com.example.ecommerce.service.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Async
    @Override
    public void sendOrderConfirmation(String to, String orderId, double amount) {
        String subject = "Order Confirmation - #" + orderId;
        String htmlBody = "<h1>Thank you for your order!</h1>" +
                "<p>Your order <strong>#" + orderId + "</strong> has been placed successfully.</p>" +
                "<p>Total Amount: <strong>$" + amount + "</strong></p>" +
                "<br/>" +
                "<p>We will notify you when it ships.</p>";

        sendHtmlMessage(to, subject, htmlBody);
    }

    @Async
    @Override
    public void sendHtmlMessage(String to, String subject, String htmlBody) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlBody, true);

            mailSender.send(message);
            log.info("Email sent to {}", to);
        } catch (MessagingException e) {
            log.error("Failed to send email to {}", to, e);
            // Don't throw exception to avoid breaking the main flow, just log it.
        }
    }
}
