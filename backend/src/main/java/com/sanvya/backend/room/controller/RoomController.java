package com.sanvya.backend.room.controller;

import com.sanvya.backend.room.model.ChatRoom;
import com.sanvya.backend.room.service.RoomService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin(origins = "*")
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    @PostMapping("/create")
    public ChatRoom createRoom() {
        return roomService.createRoom();
    }

    @GetMapping("/{roomId}")
    public ChatRoom getRoom(@PathVariable String roomId) {
        return roomService.getRoom(roomId);
    }

    @PostMapping("/{roomId}/join")
    public ChatRoom joinRoom(
            @PathVariable String roomId,
            @RequestParam String userId
    ) {
        roomService.joinRoom(roomId, userId);
        return roomService.getRoom(roomId);
    }

    @DeleteMapping("/{roomId}/leave")
    public void leaveRoom(
            @PathVariable String roomId,
            @RequestParam String userId
    ) {
        roomService.removeUser(roomId, userId);
    }
}