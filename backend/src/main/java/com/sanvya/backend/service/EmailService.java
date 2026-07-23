package com.sanvya.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendFeedback(String feedback) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(fromEmail);
        message.setTo(fromEmail);
        message.setSubject("📩 New Anonymous Feedback - SANVYA");

        String body = """
                ================================
                     NEW ANONYMOUS FEEDBACK
                ================================

                Message:

                %s

                ================================

                Sent from the SANVYA Feedback Form.
                """.formatted(feedback);

        message.setText(body);

        mailSender.send(message);
    }
}