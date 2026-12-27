package com.ripple.ai;

import com.ripple.common.ApiResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/ai")
public class AiAssistantController {

    private final GeminiClientService geminiClientService;

    @Value("${ripple.ai.provider:gemini}")
    private String provider;

    public AiAssistantController(GeminiClientService geminiClientService) {
        this.geminiClientService = geminiClientService;
    }

    public record ChatRequest(
            @NotBlank String message,
            String analysisTitle
    ) {}

    @PostMapping("/chat")
    public ApiResponse<Map<String, Object>> chat(
            @Valid @RequestBody ChatRequest req) {

        String title = req.analysisTitle() == null
                ? "the user's decision"
                : req.analysisTitle();

        String prompt = """
                You are Ripple, an intelligent decision-support assistant.

                Help the user think critically about decisions.
                Explain opportunities, risks, consequences and alternatives.
                Be practical, balanced and clear.
                Do not invent facts.

                Decision: %s

                User message: %s
                """.formatted(title, req.message());

        String reply = geminiClientService.generate(prompt);

        return ApiResponse.ok(Map.of(
                "reply", reply,
                "provider", "gemini",
                "isDemo", false
        ));
    }
}