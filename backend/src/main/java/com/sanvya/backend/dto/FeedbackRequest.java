package com.sanvya.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class FeedbackRequest {

    @NotBlank(message = "Feedback cannot be empty")
    @Size(max = 1000, message = "Feedback is too long")
    private String message;

    public FeedbackRequest() {
    }

    public FeedbackRequest(String message) {
        this.message = message;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}