package com.sanvya.backend.session.service;

import com.sanvya.backend.matchmaking.service.MatchmakingService;
import org.springframework.stereotype.Service;
import com.sanvya.backend.room.service.RoomService;
import org.springframework.messaging.simp.SimpMessagingTemplate;

@Service
public class DisconnectCleanupService {

    private final MatchmakingService matchmakingService;
    private final UserSessionService userSessionService;
    private final RoomService roomService;
    private final SimpMessagingTemplate messagingTemplate;

    public DisconnectCleanupService(
        MatchmakingService matchmakingService,
        UserSessionService userSessionService,
        RoomService roomService,
        SimpMessagingTemplate messagingTemplate
) {
    this.matchmakingService = matchmakingService;
    this.userSessionService = userSessionService;
    this.roomService = roomService;
    this.messagingTemplate = messagingTemplate;
}

    public void cleanup(String userId) {

    System.out.println(
            "🧹 Starting cleanup for : " + userId
    );

    matchmakingService.leaveQueue(userId);

    System.out.println(
            "✅ Removed from matchmaking queue : " + userId
    );

    String roomId = userSessionService.getRoom(userId);

    if (roomId == null) {

        System.out.println(
                "ℹ User is not inside any room."
        );

        return;
    }

    System.out.println(
            "🏠 User belongs to room : " + roomId
    );

    String remainingUser = roomService.getRemainingUser(
        roomId,
        userId
);

roomService.removeUser(
        roomId,
        userId
);

userSessionService.leaveRoom(userId);

if (remainingUser != null) {

    messagingTemplate.convertAndSend(
            "/topic/match/" + remainingUser,
            "PARTNER_DISCONNECTED"
    );

    System.out.println(
            "📤 PARTNER_DISCONNECTED sent to : "
                    + remainingUser
    );
}

System.out.println(
        "✅ Room cleanup completed for : " + userId
);
}
}