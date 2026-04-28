package com.mentalhealth.repository;

import com.mentalhealth.entity.SupportGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SupportGroupRepository extends JpaRepository<SupportGroup, Long> {
    List<SupportGroup> findByCategory(String category);
}
