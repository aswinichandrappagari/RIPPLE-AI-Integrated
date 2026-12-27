package com.ripple.analysis;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface AnalysisRepository extends JpaRepository<AnalysisEntity, UUID> {
    Page<AnalysisEntity> findByUserIdAndArchivedFalse(UUID userId, Pageable pageable);
    Optional<AnalysisEntity> findByIdAndUserId(UUID id, UUID userId);
}
