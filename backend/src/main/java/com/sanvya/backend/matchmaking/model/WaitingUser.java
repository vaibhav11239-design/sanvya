package com.sanvya.backend.matchmaking.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WaitingUser {

    private String userId;

    private String nickname;

    private String gender;

    private String chatType;

    private Instant joinedAt;

}