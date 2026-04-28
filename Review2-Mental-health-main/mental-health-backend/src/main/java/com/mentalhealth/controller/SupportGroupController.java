package com.mentalhealth.controller;

import com.mentalhealth.entity.ForumPost;
import com.mentalhealth.entity.SupportGroup;
import com.mentalhealth.entity.User;
import com.mentalhealth.repository.ForumPostRepository;
import com.mentalhealth.repository.SupportGroupRepository;
import com.mentalhealth.repository.UserRepository;
import com.mentalhealth.service.SupportGroupService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/groups")
@RequiredArgsConstructor
public class SupportGroupController {

    private final SupportGroupService groupService;
    private final ForumPostRepository forumPostRepository;
    private final UserRepository userRepository;
    private final SupportGroupRepository groupRepository;

    @GetMapping
    public ResponseEntity<List<SupportGroup>> getAll() {
        return ResponseEntity.ok(groupService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SupportGroup> getById(@PathVariable Long id) {
        return ResponseEntity.ok(groupService.getById(id));
    }

    @PostMapping
    public ResponseEntity<SupportGroup> create(@RequestBody SupportGroup group) {
        return ResponseEntity.ok(groupService.save(group));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SupportGroup> update(@PathVariable Long id, @RequestBody SupportGroup group) {
        group.setId(id);
        return ResponseEntity.ok(groupService.save(group));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        groupRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/posts")
    public ResponseEntity<List<ForumPost>> getPosts(@PathVariable Long id) {
        return ResponseEntity.ok(forumPostRepository.findByGroupId(id));
    }

    @PostMapping("/{id}/posts")
    public ResponseEntity<ForumPost> createPost(@PathVariable Long id,
                                                 @RequestBody ForumPost post,
                                                 Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        SupportGroup group = groupService.getById(id);
        post.setAuthor(user);
        post.setGroup(group);
        post.setCreatedAt(LocalDateTime.now());
        return ResponseEntity.ok(forumPostRepository.save(post));
    }
}
