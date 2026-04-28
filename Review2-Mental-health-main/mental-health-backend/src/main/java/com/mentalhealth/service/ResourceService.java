package com.mentalhealth.service;

import com.mentalhealth.entity.Resource;
import com.mentalhealth.repository.ResourceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ResourceService {

    private final ResourceRepository resourceRepository;

    public List<Resource> getAll() {
        return resourceRepository.findAll();
    }

    public List<Resource> getByCategory(String category) {
        return resourceRepository.findByCategory(category);
    }

    public Resource save(Resource resource) {
        return resourceRepository.save(resource);
    }

    public void delete(Long id) {
        resourceRepository.deleteById(id);
    }
}
