package vn.edu.iuh.backendai.controller;

import vn.edu.iuh.backendai.dto.ChatRequest;
import vn.edu.iuh.backendai.dto.ChatResponse;
import vn.edu.iuh.backendai.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/chat")
@CrossOrigin(origins = "http://localhost:3000")
public class ChatController {
    
    @Autowired
    private ChatService chatService;
    
    @PostMapping
    public ChatResponse chat(@RequestBody ChatRequest request) {
        String userMessage = request.getMessage();
        String aiResponse = chatService.generateResponse(userMessage);
        return new ChatResponse(aiResponse);
    }
}

