package com.ripple.analysis;

import com.ripple.common.ApiResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.NoSuchElementException;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/analyses")
public class AnalysisController {

    private final AnalysisRepository analysisRepository;

    public AnalysisController(AnalysisRepository analysisRepository) {
        this.analysisRepository = analysisRepository;
    }

    public record CreateAnalysisRequest(
            @NotBlank String title,
            @NotBlank String proposedChange,
            String category,
            String timeHorizon
    ) {}

    @GetMapping
    public ApiResponse<Page<AnalysisEntity>> list(Authentication auth, Pageable pageable) {
        UUID userId = (UUID) auth.getPrincipal();
        return ApiResponse.ok(analysisRepository.findByUserIdAndArchivedFalse(userId, pageable));
    }

    @PostMapping
    public ApiResponse<AnalysisEntity> create(Authentication auth, @Valid @RequestBody CreateAnalysisRequest req) {
        UUID userId = (UUID) auth.getPrincipal();
        AnalysisEntity a = new AnalysisEntity();
        a.setUserId(userId);
        a.setCode("ANL-" + Math.abs(UUID.randomUUID().hashCode() % 900 + 100));
        a.setTitle(req.title());
        a.setProposedChange(req.proposedChange());
        a.setCategory(req.category() != null ? req.category() : "Strategy");
        a.setTimeHorizon(req.timeHorizon() != null ? req.timeHorizon() : "12 Months");
        return ApiResponse.ok("Analysis created", analysisRepository.save(a));
    }

    @GetMapping("/{id}")
    public ApiResponse<AnalysisEntity> get(Authentication auth, @PathVariable UUID id) {
        UUID userId = (UUID) auth.getPrincipal();
        return ApiResponse.ok(analysisRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new NoSuchElementException("Analysis not found")));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> delete(Authentication auth, @PathVariable UUID id) {
        UUID userId = (UUID) auth.getPrincipal();
        AnalysisEntity entity = analysisRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new NoSuchElementException("Analysis not found"));
        analysisRepository.delete(entity);
        return ApiResponse.ok("Deleted", "OK");
    }
}
