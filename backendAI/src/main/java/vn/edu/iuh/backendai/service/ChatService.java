package vn.edu.iuh.backendai.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.Map;
import java.util.List;

@Service
public class ChatService {

    @Value("${groq.api.key}")
    private String groqApiKey;

    @Autowired
    private RestTemplate restTemplate;

    // Endpoint chuẩn của Groq (tương thích OpenAI)
    private static final String GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

    private final ObjectMapper objectMapper = new ObjectMapper();

    public String generateResponse(String message) {
        try {
            String requestBody = createRequestBody(message);

            HttpHeaders headers = new HttpHeaders();
            headers.set("Content-Type", "application/json");
            // Groq dùng Bearer Token để xác thực
            headers.set("Authorization", "Bearer " + groqApiKey);

            HttpEntity<String> entity = new HttpEntity<>(requestBody, headers);
            ResponseEntity<String> response = restTemplate.exchange(
                    GROQ_API_URL,
                    HttpMethod.POST,
                    entity,
                    String.class
            );

            return parseResponse(response.getBody());
        } catch (Exception e) {
            return "Lỗi Groq rồi Nguyên ơi: " + e.getMessage();
        }
    }

    private String createRequestBody(String message) throws Exception {
        // Nguyên cập nhật sang model llama-3.1-8b-instant (đang được support và cực nhanh)
        return objectMapper.writeValueAsString(Map.of(
                "model", "llama-3.1-8b-instant",
                "messages", List.of(
                        Map.of("role", "user", "content", message)
                )
        ));
    }

    private String parseResponse(String responseBody) throws Exception {
        JsonNode rootNode = objectMapper.readTree(responseBody);
        // Bóc tách theo cấu trúc: choices[0].message.content
        if (rootNode.has("choices")) {
            JsonNode choices = rootNode.get("choices");
            if (choices.isArray() && choices.size() > 0) {
                return choices.get(0).get("message").get("content").asText();
            }
        }
        return "AI Groq im lặng một cách lạ thường...";
    }
}