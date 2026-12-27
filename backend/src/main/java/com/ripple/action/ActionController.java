package com.ripple.action;

import com.ripple.common.ApiResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/actions")
public class ActionController {

    private final ActionRepository repo;

    public ActionController(ActionRepository repo) {
        this.repo = repo;
    }

    public record CreateActionRequest(@NotBlank String title, String priority, String mode, String ownerName, String linkedConsequenceCode, String notes) {}

    @GetMapping
    public ApiResponse<List<ActionEntity>> list(Authentication auth, @RequestParam(required = false) String mode) {
        UUID userId = (UUID) auth.getPrincipal();
        return ApiResponse.ok(mode != null ? repo.findByUserIdAndModeIgnoreCase(userId, mode) : repo.findByUserId(userId));
    }

    @PostMapping
    public ApiResponse<ActionEntity> create(Authentication auth, @Valid @RequestBody CreateActionRequest req) {
        UUID userId = (UUID) auth.getPrincipal();
        ActionEntity a = new ActionEntity();
        a.setUserId(userId);
        a.setTitle(req.title());
        a.setPriority(req.priority() != null ? req.priority() : "MEDIUM");
        a.setMode(req.mode() != null ? req.mode() : "Action");
        a.setOwnerName(req.ownerName());
        a.setLinkedConsequenceCode(req.linkedConsequenceCode());
        a.setNotes(req.notes());
        return ApiResponse.ok("Action created", repo.save(a));
    }

    @PatchMapping("/{id}/toggle")
    public ApiResponse<ActionEntity> toggle(Authentication auth, @PathVariable UUID id) {
        UUID userId = (UUID) auth.getPrincipal();
        ActionEntity a = repo.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new NoSuchElementException("Action not found"));
        a.setStatus("COMPLETED".equals(a.getStatus()) ? "TODO" : "COMPLETED");
        return ApiResponse.ok(repo.save(a));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> delete(Authentication auth, @PathVariable UUID id) {
        UUID userId = (UUID) auth.getPrincipal();
        ActionEntity a = repo.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new NoSuchElementException("Action not found"));
        repo.delete(a);
        return ApiResponse.ok("Deleted", "OK");
    }
}
