package com.sanvya.backend.matchmaking.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MatchFoundMessage {

    private String roomId;

    private String partnerId;

    private String partnerNickname;

}