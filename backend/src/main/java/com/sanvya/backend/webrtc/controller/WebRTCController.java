package com.sanvya.backend.webrtc.controller;

import com.sanvya.backend.webrtc.dto.CallEndMessage;
import com.sanvya.backend.webrtc.dto.CameraStateMessage;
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

        messagingTemplate.convertAndSend(
                "/topic/webrtc/" + answer.getRoomId() + "/answer",
                answer
        );
    }

    /*
     * ----------------------------------------
     * ICE
     * ----------------------------------------
     */

    @MessageMapping("/webrtc.ice")
    public void ice(IceCandidateMessage candidate) {

        messagingTemplate.convertAndSend(
                "/topic/webrtc/" + candidate.getRoomId() + "/ice",
                candidate
        );
    }

    /*
     * ----------------------------------------
     * Camera State
     * ----------------------------------------
     */

    @MessageMapping("/webrtc.camera")
    public void camera(CameraStateMessage message) {

        messagingTemplate.convertAndSend(
                "/topic/webrtc/" + message.getRoomId() + "/camera",
                message
        );
    }

    /*
     * ----------------------------------------
     * Call End
     * ----------------------------------------
     */

    @MessageMapping("/webrtc.end")
    public void end(CallEndMessage message) {

        messagingTemplate.convertAndSend(
                "/topic/webrtc/" + message.getRoomId() + "/end",
                message
        );
    }

}