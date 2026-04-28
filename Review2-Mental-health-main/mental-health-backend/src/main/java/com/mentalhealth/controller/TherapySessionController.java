package com.mentalhealth.controller;

import com.mentalhealth.entity.TherapySession;
import com.mentalhealth.entity.User;
import com.mentalhealth.repository.UserRepository;
import com.mentalhealth.service.TherapySessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sessions")
@RequiredArgsConstructor
public class TherapySessionController {

    private final TherapySessionService sessionService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<TherapySession>> getMySessions(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(sessionService.getSessionsByUser(user.getId()));
    }

    @GetMapping("/all")
    public ResponseEntity<List<TherapySession>> getAllSessions() {
        return ResponseEntity.ok(sessionService.getAll());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<TherapySession>> getByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(sessionService.getSessionsByUser(userId));
    }

    @PostMapping
    public ResponseEntity<TherapySession> create(@RequestBody TherapySession session, Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        session.setUser(user);
        return ResponseEntity.ok(sessionService.save(session));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TherapySession> update(@PathVariable Long id, @RequestBody TherapySession session) {
        session.setId(id);
        return ResponseEntity.ok(sessionService.save(session));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        sessionService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
