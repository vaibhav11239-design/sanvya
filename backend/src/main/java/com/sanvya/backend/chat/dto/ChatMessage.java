package com.sanvya.backend.chat.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessage {

    /**
     * Chat room identifier
     */
    private String roomId;

    /**
     * User who generated this event
     */
    private String senderId;

    /**
     * Anonymous nickname
     */
    private String nickname;

    /**
     * Type of websocket event
     */
    private MessageType type;

    /**
     * Chat message or system message
     */
    private String content;

    /**
     * Server timestamp
     */
    private Instant timestamp;
}