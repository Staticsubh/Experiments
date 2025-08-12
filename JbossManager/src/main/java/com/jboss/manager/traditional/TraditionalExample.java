package com.jboss.manager.traditional;

/**
 * Example usage of traditional payment processor
 */
public class TraditionalExample {
    
    public static void main(String[] args) {
        PaymentProcessor processor = new PaymentProcessor();
        
        // Process different types of payments
        System.out.println("=== Traditional Approach ===\n");
        
        processor.processPayment(
            PaymentProcessor.PaymentType.CREDIT_CARD, 
            1500.0, 
            "1234-5678-9012-3456"
        );
        
        processor.processPayment(
            PaymentProcessor.PaymentType.PAYPAL, 
            750.0, 
            "john.doe@email.com"
        );
        
        processor.processPayment(
            PaymentProcessor.PaymentType.BANK_TRANSFER, 
            300.0, 
            "ACC-123456789"
        );
    }
}
