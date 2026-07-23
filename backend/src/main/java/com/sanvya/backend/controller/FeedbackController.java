package com.sanvya.backend.controller;

import com.sanvya.backend.dto.FeedbackRequest;
import com.sanvya.backend.service.EmailService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = {
        "http://localhost:3000",
        "http://127.0.0.1:3000"
})
public class FeedbackController {

    private final EmailService emailService;

    public FeedbackController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping
    public ResponseEntity<String> sendFeedback(
            @Valid @RequestBody FeedbackRequest request
    ) {

        emailService.sendFeedback(request.getMessage());

        return ResponseEntity.ok("Feedback sent successfully.");
    }
}