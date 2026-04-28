package com.mentalhealth.service;

import com.mentalhealth.entity.TherapySession;
import com.mentalhealth.repository.TherapySessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TherapySessionService {

    private final TherapySessionRepository sessionRepository;

    public List<TherapySession> getAll() {
        return sessionRepository.findAll();
    }

    public List<TherapySession> getSessionsByUser(Long userId) {
        return sessionRepository.findByUserId(userId);
    }

    public TherapySession save(TherapySession session) {
        return sessionRepository.save(session);
    }

    public void delete(Long id) {
        sessionRepository.deleteById(id);
    }
}
