package com.sanvya.backend.chat.dto;

public enum MessageType {

    // Normal chat message
    MESSAGE,

    // User joined room
    JOIN,

    // User is typing
    TYPING,

    // User stopped typing
    STOP_TYPING,

    // User left conversation
    LEAVE,

    // Stranger left conversation
    STRANGER_LEFT,

    // System generated message
    SYSTEM
}