package com.sanvya.backend.session.service;

import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class UserSessionService {

    /*
     * sessionId -> userId
     */
    private final Map<String, String> sessionToUser =
            new ConcurrentHashMap<>();

    /*
     * userId -> sessionId
     */
    private final Map<String, String> userToSession =
            new ConcurrentHashMap<>();

    /*
     * userId -> roomId
     */
    private final Map<String, String> userToRoom =
            new ConcurrentHashMap<>();

    /*
     * -----------------------------
     * Session Mapping
     * -----------------------------
     */

    public void registerSession(
            String sessionId,
            String userId
    ) {

        sessionToUser.put(sessionId, userId);
        userToSession.put(userId, sessionId);

        System.out.println(
                "✅ Session Registered : "
                        + userId
                        + " -> "
                        + sessionId
        );
    }

    public void removeSession(
        String sessionId
) {

    String userId =
            sessionToUser.remove(sessionId);

    if (userId != null) {

        userToSession.remove(userId);

        System.out.println(
                "🗑 Session Removed : "
                        + userId
        );
    }

}

    /*
     * -----------------------------
     * Room Mapping
     * -----------------------------
     */

    public void assignRoom(
            String userId,
            String roomId
    ) {

        userToRoom.put(userId, roomId);

        System.out.println(
                "🏠 Room Assigned : "
                        + userId
                        + " -> "
                        + roomId
        );
    }

    public void leaveRoom(
            String userId
    ) {

        userToRoom.remove(userId);

    }

    /*
     * -----------------------------
     * Getters
     * -----------------------------
     */

    public String getUser(
            String sessionId
    ) {

        return sessionToUser.get(sessionId);

    }

    public String getSession(
            String userId
    ) {

        return userToSession.get(userId);

    }

    public String getRoom(
            String userId
    ) {

        return userToRoom.get(userId);

    }

    public boolean hasUser(
            String userId
    ) {

        return userToSession.containsKey(userId);

    }

}