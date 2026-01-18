package com.example.ecommerce.dto;

import lombok.Data;

@Data
public class PaymentRequest {
    private Long amount; // Amount in cents
    private String currency; // e.g., "usd"
}
