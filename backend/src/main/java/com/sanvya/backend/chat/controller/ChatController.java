package com.sanvya.backend.chat.controller;

import com.sanvya.backend.chat.dto.ChatMessage;
import com.sanvya.backend.chat.dto.MessageType;
import com.sanvya.backend.room.service.RoomService;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.time.Instant;

@Controller
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final RoomService roomService;

    public ChatController(
            SimpMessagingTemplate messagingTemplate,
            RoomService roomService
    ) {
        this.messagingTemplate = messagingTemplate;
        this.roomService = roomService;
    }

    @MessageMapping("/chat.sendMessage")
    public void sendMessage(
            @Payload ChatMessage message
    ) {

        message.setTimestamp(Instant.now());

        messagingTemplate.convertAndSend(
                "/topic/room/" + message.getRoomId(),
                message
        );
    }

    @MessageMapping("/chat.join")
    public void joinRoom(
            @Payload ChatMessage message
    ) {

        message.setTimestamp(Instant.now());

        messagingTemplate.convertAndSend(
                "/topic/room/" + message.getRoomId(),
                message
        );
    }

    /**
     * User leaves the room.
     */
    @MessageMapping("/chat.leave")
    public void leaveRoom(
            @Payload ChatMessage message
    ) {

        message.setTimestamp(Instant.now());

        String roomId = message.getRoomId();
        String leavingUser = message.getSenderId();

        System.out.println(
                "👋 Leave request received : "
                        + leavingUser
                        + " -> "
                        + roomId
        );

        /*
         * Check whether someone else is still inside
         * BEFORE removing the current user.
         */
        String remainingUser =
                roomService.getRemainingUser(
                        roomId,
                        leavingUser
                );

        /*
         * Remove the current user.
         */
        roomService.removeUser(
                roomId,
                leavingUser
        );

        /*
         * Nobody remains.
         */
        if (remainingUser == null) {

            System.out.println(
                    "⚠ No remaining user in room."
            );

            return;
        }

        /*
         * Notify ONLY the remaining stranger.
         */
        ChatMessage strangerLeftMessage =
                ChatMessage.builder()
                        .roomId(roomId)
                        .senderId(leavingUser)
                        .nickname(message.getNickname())
                        .type(MessageType.STRANGER_LEFT)
                        .content("The stranger has left the conversation.")
                        .timestamp(Instant.now())
                        .build();

        messagingTemplate.convertAndSend(
        "/topic/room/" + roomId,
        strangerLeftMessage
        );

        System.out.println(
                "📤 STRANGER_LEFT sent to : "
                        + remainingUser
        );
    }
}