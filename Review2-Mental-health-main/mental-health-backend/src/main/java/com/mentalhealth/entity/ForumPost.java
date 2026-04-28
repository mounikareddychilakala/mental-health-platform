package com.mentalhealth.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class ForumPost {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JsonIgnoreProperties({"password", "bio", "profilePic"})
    private User author;

    @ManyToOne
    @JsonIgnoreProperties({"members", "description"})
    private SupportGroup group;

    @Column(columnDefinition = "TEXT")
    private String content;

    private LocalDateTime createdAt;

    public String getUserEmail() {
        return author != null ? author.getEmail() : null;
    }

    public String getUserName() {
        return author != null ? author.getName() : null;
    }
}
