package com.sanvya.backend.matchmaking.service;

import com.sanvya.backend.matchmaking.model.MatchResult;
import com.sanvya.backend.matchmaking.model.WaitingUser;
import com.sanvya.backend.room.model.ChatRoom;
import com.sanvya.backend.room.service.RoomService;
import com.sanvya.backend.session.service.UserSessionService;
import org.springframework.stereotype.Service;

import java.util.Queue;
import java.util.concurrent.ConcurrentLinkedQueue;

@Service
public class MatchmakingService {

    private final Queue<WaitingUser> waitingQueue =
            new ConcurrentLinkedQueue<>();

    private final RoomService roomService;

    private final UserSessionService userSessionService;

    public MatchmakingService(
            RoomService roomService,
            UserSessionService userSessionService
    ) {
        this.roomService = roomService;
        this.userSessionService = userSessionService;
    }

    public synchronized MatchResult findMatch(WaitingUser user) {

        System.out.println(
                "📌 Queue size before poll : "
                        + waitingQueue.size()
        );

        WaitingUser partner = waitingQueue.poll();

        if (partner == null) {

            waitingQueue.offer(user);

            System.out.println(
                    "➕ Added to queue : "
                            + user.getUserId()
            );

            return MatchResult.builder()
                    .matched(false)
                    .build();
        }

        // Prevent matching with yourself
        if (partner.getUserId().equals(user.getUserId())) {

            waitingQueue.offer(user);

            return MatchResult.builder()
                    .matched(false)
                    .build();
        }

        ChatRoom room = roomService.createRoom();

        roomService.joinRoom(
                room.getId(),
                user.getUserId()
        );

        roomService.joinRoom(
                room.getId(),
                partner.getUserId()
        );

        // -------------------------------
        // Store Room Mapping
        // -------------------------------

        userSessionService.assignRoom(
                user.getUserId(),
                room.getId()
        );

        userSessionService.assignRoom(
                partner.getUserId(),
                room.getId()
        );

        System.out.println(
                "🎉 Match Created : "
                        + user.getUserId()
                        + " ↔ "
                        + partner.getUserId()
        );

        return MatchResult.builder()
                .matched(true)
                .roomId(room.getId())
                .partner(partner)
                .build();
    }

    public void leaveQueue(String userId) {

        waitingQueue.removeIf(user ->
                user.getUserId().equals(userId)
        );

        System.out.println(
                "👋 Removed from queue : "
                        + userId
        );
    }

    public boolean isWaiting(String userId) {

        return waitingQueue.stream()
                .anyMatch(user ->
                        user.getUserId().equals(userId)
                );
    }

    public void clearQueue() {
        waitingQueue.clear();
    }

    public int queueSize() {
        return waitingQueue.size();
    }
}