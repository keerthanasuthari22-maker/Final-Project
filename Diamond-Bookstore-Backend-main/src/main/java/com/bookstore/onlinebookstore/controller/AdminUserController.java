package com.bookstore.onlinebookstore.controller;

import com.bookstore.onlinebookstore.entity.User;
import com.bookstore.onlinebookstore.service.AdminUserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminUserController {

    private final AdminUserService adminUserService;

    public AdminUserController(AdminUserService adminUserService) {
        this.adminUserService = adminUserService;
    }

    // Get all users
    @GetMapping
    public List<User> getAllUsers() {
        return adminUserService.getAllUsers();
    }

    // Update user
    @PutMapping("/{id}")
    public User updateUser(@PathVariable int id, @RequestBody User user) {
        return adminUserService.updateUser(id, user);
    }

    // Delete user
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable int id) {
        adminUserService.deleteUser(id);
    }
}
