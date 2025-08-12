package com.jboss.manager.traditional;

/**
 * Traditional approach - Payment processor with hard-coded logic
 * Problems: Violates Open/Closed Principle, hard to maintain and extend
 */
public class PaymentProcessor {
    
    public enum PaymentType {
        CREDIT_CARD, PAYPAL, BANK_TRANSFER
    }
    
    public void processPayment(PaymentType type, double amount, String details) {
        // Traditional approach using if-else statements
        if (type == PaymentType.CREDIT_CARD) {
            System.out.println("Processing Credit Card Payment");
            System.out.println("Amount: $" + amount);
            System.out.println("Card Details: " + details);
            
            // Credit card specific logic
            if (amount > 1000) {
                System.out.println("Applying 2.5% processing fee");
                amount *= 1.025;
            }
            System.out.println("Charging card: $" + amount);
            System.out.println("Credit Card payment processed successfully!\n");
            
        } else if (type == PaymentType.PAYPAL) {
            System.out.println("Processing PayPal Payment");
            System.out.println("Amount: $" + amount);
            System.out.println("PayPal Email: " + details);
            
            // PayPal specific logic
            if (amount > 500) {
                System.out.println("Applying 3% processing fee");
                amount *= 1.03;
            }
            System.out.println("Redirecting to PayPal...");
            System.out.println("PayPal payment processed successfully!\n");
            
        } else if (type == PaymentType.BANK_TRANSFER) {
            System.out.println("Processing Bank Transfer");
            System.out.println("Amount: $" + amount);
            System.out.println("Account Details: " + details);
            
            // Bank transfer specific logic
            System.out.println("Applying fixed $5 processing fee");
            amount += 5;
            System.out.println("Initiating bank transfer: $" + amount);
            System.out.println("Bank transfer processed successfully!\n");
            
        } else {
            throw new IllegalArgumentException("Unsupported payment type: " + type);
        }
    }
}
