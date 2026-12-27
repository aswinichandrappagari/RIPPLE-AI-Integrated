package com.ripple.action;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ActionRepository extends JpaRepository<ActionEntity, UUID> {
    List<ActionEntity> findByUserId(UUID userId);
    List<ActionEntity> findByUserIdAndModeIgnoreCase(UUID userId, String mode);
    Optional<ActionEntity> findByIdAndUserId(UUID id, UUID userId);
}
