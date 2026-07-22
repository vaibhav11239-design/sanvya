package com.sanvya.backend.webrtc.controller;

import com.sanvya.backend.webrtc.dto.CallEndMessage;
import com.sanvya.backend.webrtc.dto.IceCandidateMessage;
import com.sanvya.backend.webrtc.dto.WebRTCAnswer;
import com.sanvya.backend.webrtc.dto.WebRTCOffer;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class WebRTCController {

    private final SimpMessagingTemplate messagingTemplate;

    public WebRTCController(
            SimpMessagingTemplate messagingTemplate
    ) {
        this.messagingTemplate = messagingTemplate;
    }

    /*
     * ----------------------------------------
     * Offer
     * ----------------------------------------
     */

    @MessageMapping("/webrtc.offer")
    public void offer(WebRTCOffer offer) {

        System.out.println(
                "📤 Offer : " + offer.getRoomId()
        );

        messagingTemplate.convertAndSend(
                "/topic/webrtc/" + offer.getRoomId() + "/offer",
                offer
        );
    }

    /*
     * ----------------------------------------
     * Answer
     * ----------------------------------------
     */

    @MessageMapping("/webrtc.answer")
    public void answer(WebRTCAnswer answer) {

        System.out.println(
                "📤 Answer : " + answer.getRoomId()
        );

        messagingTemplate.convertAndSend(
                "/topic/webrtc/" + answer.getRoomId() + "/answer",
                answer
        );
    }

    /*
     * ----------------------------------------
     * ICE Candidate
     * ----------------------------------------
     */

    @MessageMapping("/webrtc.ice")
    public void ice(IceCandidateMessage candidate) {

        System.out.println(
                "🧊 ICE : " + candidate.getRoomId()
        );

        messagingTemplate.convertAndSend(
                "/topic/webrtc/" + candidate.getRoomId() + "/ice",
                candidate
        );
    }

    /*
     * ----------------------------------------
     * Call End
     * ----------------------------------------
     */

    @MessageMapping("/webrtc.end")
    public void end(CallEndMessage message) {

        System.out.println(
                "📴 Call End : " + message.getRoomId()
        );

        messagingTemplate.convertAndSend(
                "/topic/webrtc/" + message.getRoomId() + "/end",
                message
        );
    }

}