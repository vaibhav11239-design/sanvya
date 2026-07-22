package com.sanvya.backend.matchmaking.controller;

import com.sanvya.backend.matchmaking.dto.MatchFoundMessage;
import com.sanvya.backend.matchmaking.dto.MatchmakingMessage;
import com.sanvya.backend.matchmaking.model.MatchResult;
import com.sanvya.backend.matchmaking.model.WaitingUser;
import com.sanvya.backend.matchmaking.service.MatchmakingService;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import com.sanvya.backend.session.service.UserSessionService;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;

import java.time.Instant;

@Controller
public class MatchmakingWebSocketController {

    private final MatchmakingService matchmakingService;
    private final SimpMessagingTemplate messagingTemplate;
    private final UserSessionService userSessionService;

    public MatchmakingWebSocketController(
        MatchmakingService matchmakingService,
        SimpMessagingTemplate messagingTemplate,
        UserSessionService userSessionService
) {
    this.matchmakingService = matchmakingService;
    this.messagingTemplate = messagingTemplate;
    this.userSessionService = userSessionService;
}

    @MessageMapping("/matchmaking.join")
    public void joinQueue(
        MatchmakingMessage request,
        StompHeaderAccessor accessor
) {
        String sessionId = accessor.getSessionId();

        userSessionService.registerSession(
                sessionId,
                request.getUserId()
        );

        System.out.println(
                "📝 Registered Session : "
                        + sessionId
                        + " -> "
                        + request.getUserId()
        );

        WaitingUser waitingUser = WaitingUser.builder()
                .userId(request.getUserId())
                .nickname(request.getNickname())
                .gender(request.getGender())
                .chatType(request.getChatType())
                .joinedAt(Instant.now())
                .build();

        MatchResult result = matchmakingService.findMatch(waitingUser);

        if (!result.isMatched()) {
            return;
        }

        System.out.println("Matched " +
                waitingUser.getUserId() +
                " with " +
                result.getPartner().getUserId());

        MatchFoundMessage currentUser = MatchFoundMessage.builder()
                .roomId(result.getRoomId())
                .partnerId(result.getPartner().getUserId())
                .partnerNickname(result.getPartner().getNickname())
                .build();
        System.out.println("Sending to topic : /topic/match/" + waitingUser.getUserId());        
        messagingTemplate.convertAndSend(
                "/topic/match/" + waitingUser.getUserId(),
                currentUser
        );

        MatchFoundMessage partner = MatchFoundMessage.builder()
                .roomId(result.getRoomId())
                .partnerId(waitingUser.getUserId())
                .partnerNickname(waitingUser.getNickname())
                .build();
        System.out.println("Sending to topic : /topic/match/" + result.getPartner().getUserId());
        messagingTemplate.convertAndSend(
                "/topic/match/" + result.getPartner().getUserId(),
                partner
        );
    }
    @MessageMapping("/matchmaking.leave")
        public void leaveQueue(
                MatchmakingMessage request
        ) {

        System.out.println(
                "👋 Leave matchmaking request : "
                        + request.getUserId()
        );

        matchmakingService.leaveQueue(
                request.getUserId()
        );
        }
}