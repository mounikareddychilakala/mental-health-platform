package com.mentalhealth.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Resource {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String category;
    private String type;
    private String tags;

    @Column(columnDefinition = "TEXT")
    private String content;

    private String url;
}
