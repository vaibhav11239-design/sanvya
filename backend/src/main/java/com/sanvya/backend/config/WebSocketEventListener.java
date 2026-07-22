package com.sanvya.backend.config;

import com.sanvya.backend.session.service.UserSessionService;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import com.sanvya.backend.session.service.DisconnectCleanupService;

@Component
public class WebSocketEventListener {

    private final UserSessionService userSessionService;
        private final DisconnectCleanupService disconnectCleanupService;

        public WebSocketEventListener(
                UserSessionService userSessionService,
                DisconnectCleanupService disconnectCleanupService
        ) {
        this.userSessionService = userSessionService;
        this.disconnectCleanupService = disconnectCleanupService;
        }

    /*
     * ---------------------------------------
     * Client Connected
     * ---------------------------------------
     */

    @EventListener
    public void handleWebSocketConnect(
            SessionConnectEvent event
    ) {

        StompHeaderAccessor accessor =
                StompHeaderAccessor.wrap(
                        event.getMessage()
                );

        String sessionId =
                accessor.getSessionId();

        System.out.println(
                "🟢 WebSocket Connected : "
                        + sessionId
        );

    }

    /*
     * ---------------------------------------
     * Client Disconnected
     * ---------------------------------------
     */

    @EventListener
    public void handleWebSocketDisconnect(
            SessionDisconnectEvent event
    ) {

        String sessionId =
                event.getSessionId();

        System.out.println(
                "🔴 WebSocket Disconnected : "
                        + sessionId
        );

        String userId =
                userSessionService.getUser(sessionId);

        if (userId == null) {

            System.out.println(
                    "⚠ No user mapped with session."
            );

            return;
        }

        System.out.println(
                "👤 Disconnected User : "
                        + userId
        );

        disconnectCleanupService.cleanup(userId);

        userSessionService.removeSession(sessionId);

    }

}