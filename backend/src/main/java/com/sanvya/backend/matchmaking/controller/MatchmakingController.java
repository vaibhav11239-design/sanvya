package com.sanvya.backend.matchmaking.controller;

import com.sanvya.backend.matchmaking.model.MatchResult;
import com.sanvya.backend.matchmaking.model.WaitingUser;
import com.sanvya.backend.matchmaking.service.MatchmakingService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/matchmaking")
@CrossOrigin(origins = "*")
public class MatchmakingController {

    private final MatchmakingService matchmakingService;

    public MatchmakingController(
            MatchmakingService matchmakingService
    ) {
        this.matchmakingService = matchmakingService;
    }

    @PostMapping("/find")
    public MatchResult findMatch(
            @RequestBody WaitingUser user
    ) {
        return matchmakingService.findMatch(user);
    }

    @DeleteMapping("/leave/{userId}")
    public void leaveQueue(
            @PathVariable String userId
    ) {
        matchmakingService.leaveQueue(userId);
    }

    @GetMapping("/queue-size")
    public int queueSize() {
        return matchmakingService.queueSize();
    }
}