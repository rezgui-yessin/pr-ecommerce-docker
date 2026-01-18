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
        if (fromEmail == null || fromEmail.contains("placeholder")) {
            log.warn("Email sending skipped: No valid credentials configured (from: {}).", fromEmail);
            return;
        }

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

    @Async
    @Override
    public void sendContactMessage(com.example.ecommerce.dto.EmailRequest request) {
        String to = "yassinedebich214@gmail.com";
        String subject = "New Contact Message from " + request.getName() + ": " + request.getSubject();

        StringBuilder body = new StringBuilder();
        body.append("<h1>New Contact Message</h1>");
        body.append("<p><strong>Name:</strong> ").append(request.getName()).append("</p>");
        body.append("<p><strong>Email:</strong> ").append(request.getEmail()).append("</p>");
        body.append("<p><strong>Subject:</strong> ").append(request.getSubject()).append("</p>");
        body.append("<br/>");
        body.append("<p><strong>Message:</strong></p>");
        body.append("<p>").append(request.getMessage().replace("\n", "<br/>")).append("</p>");

        sendHtmlMessage(to, subject, body.toString());
    }
}
