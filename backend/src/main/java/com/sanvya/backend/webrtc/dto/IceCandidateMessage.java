package com.sanvya.backend.webrtc.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class IceCandidateMessage {

    private String roomId;

    private String senderId;

    private Object candidate;

}