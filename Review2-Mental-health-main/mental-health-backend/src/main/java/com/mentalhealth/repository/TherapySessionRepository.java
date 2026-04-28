package com.mentalhealth.repository;

import com.mentalhealth.entity.TherapySession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TherapySessionRepository extends JpaRepository<TherapySession, Long> {
    List<TherapySession> findByUserId(Long userId);
}
