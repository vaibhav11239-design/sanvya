package com.sanvya.backend.room.service;

import com.sanvya.backend.room.model.ChatRoom;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RoomService {

    private final Map<String, ChatRoom> rooms =
            new ConcurrentHashMap<>();

    public ChatRoom createRoom() {

        ChatRoom room = ChatRoom.builder()
                .id(UUID.randomUUID().toString())
                .createdAt(Instant.now())
                .build();

        rooms.put(room.getId(), room);

        System.out.println("✅ Room created : " + room.getId());

        return room;
    }

    public ChatRoom getRoom(String roomId) {
        return rooms.get(roomId);
    }

    public void joinRoom(String roomId, String userId) {

        ChatRoom room = rooms.get(roomId);

        if (room == null) {
            return;
        }

        room.getUsers().add(userId);

        System.out.println(
                "👤 " + userId +
                " joined room " +
                roomId
        );
    }

    /**
     * Remove a user from a room.
     */
    public boolean removeUser(
            String roomId,
            String userId
    ) {

        ChatRoom room = rooms.get(roomId);

        if (room == null) {
            return false;
        }

        room.getUsers().remove(userId);

        System.out.println(
                "👋 " + userId +
                " left room " +
                roomId
        );

        if (room.getUsers().isEmpty()) {

            rooms.remove(roomId);

            System.out.println(
                    "🗑 Room deleted : " +
                    roomId
            );

            return false;
        }

        return true;
    }

    /**
     * Returns the remaining user's id.
     * MUST be called BEFORE removeUser().
     */
    public String getRemainingUser(
            String roomId,
            String leavingUser
    ) {

        ChatRoom room = rooms.get(roomId);

        if (room == null) {
            return null;
        }

        for (String user : room.getUsers()) {

            if (!user.equals(leavingUser)) {
                return user;
            }

        }

        return null;
    }

    /**
     * Number of users inside room.
     */
    public int roomSize(String roomId) {

        ChatRoom room = rooms.get(roomId);

        if (room == null) {
            return 0;
        }

        return room.getUsers().size();
    }

    /**
     * Check room existence.
     */
    public boolean roomExists(String roomId) {
        return rooms.containsKey(roomId);
    }

    /**
     * Delete room manually.
     */
    public void deleteRoom(String roomId) {

        rooms.remove(roomId);

        System.out.println(
                "🗑 Room force deleted : " +
                roomId
        );
    }

    /**
     * Returns all users.
     * Useful for future audio/video features.
     */
    public Set<String> getUsers(String roomId) {

        ChatRoom room = rooms.get(roomId);

        if (room == null) {
            return Set.of();
        }

        return room.getUsers();
    }
}