package com.mentalhealth.service;

import com.mentalhealth.entity.SupportGroup;
import com.mentalhealth.repository.SupportGroupRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SupportGroupService {

    private final SupportGroupRepository groupRepository;

    public List<SupportGroup> getAll() {
        return groupRepository.findAll();
    }

    public SupportGroup getById(Long id) {
        return groupRepository.findById(id).orElseThrow(() -> new RuntimeException("Group not found"));
    }

    public SupportGroup save(SupportGroup group) {
        return groupRepository.save(group);
    }
}
