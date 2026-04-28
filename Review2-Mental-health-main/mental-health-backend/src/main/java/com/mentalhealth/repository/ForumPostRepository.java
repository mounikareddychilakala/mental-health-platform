package com.mentalhealth.repository;

import com.mentalhealth.entity.ForumPost;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ForumPostRepository extends JpaRepository<ForumPost, Long> {
    List<ForumPost> findByGroupId(Long groupId);
}
