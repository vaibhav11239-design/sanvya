package com.sanvya.backend.matchmaking.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MatchmakingMessage {

    private String userId;

    private String nickname;

    private String gender;

    private String chatType;

}