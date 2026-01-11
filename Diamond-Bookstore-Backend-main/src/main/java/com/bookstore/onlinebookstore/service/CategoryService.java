package com.bookstore.onlinebookstore.service;

import com.bookstore.onlinebookstore.entity.Category;
import com.bookstore.onlinebookstore.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    // PUBLIC + ADMIN
    public List<Category> getAll() {
        return categoryRepository.findAll();
    }

    // ADMIN
    public Category create(Category category) {
        return categoryRepository.save(category);
    }

    // ADMIN
    public Category update(int id, Category updated) {
        Category existing = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        existing.setName(updated.getName());
        return categoryRepository.save(existing);
    }

    // ADMIN
    public void delete(int id) {
        categoryRepository.deleteById(id);
    }
}
