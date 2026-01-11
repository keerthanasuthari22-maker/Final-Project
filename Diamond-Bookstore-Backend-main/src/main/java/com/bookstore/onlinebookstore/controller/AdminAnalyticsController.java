package com.bookstore.onlinebookstore.controller;

import com.bookstore.onlinebookstore.service.AnalyticsService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/analytics")
@PreAuthorize("hasRole('ADMIN')")
public class AdminAnalyticsController {

    private final AnalyticsService analyticsService;

    public AdminAnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    // 📊 Monthly Sales
    @GetMapping("/monthly-sales")
    public List<Object[]> monthlySales() {
        return analyticsService.getMonthlySales();
    }

    // 📚 Top Selling Books
    @GetMapping("/top-books")
    public List<Object[]> topBooks() {
        return analyticsService.getTopBooks();
    }

    // 📂 Category Sales
    @GetMapping("/category-sales")
    public List<Object[]> categorySales() {
        return analyticsService.getCategorySales();
    }

    // 📦 Order Status Distribution
    @GetMapping("/order-status")
    public List<Object[]> orderStatus() {
        return analyticsService.getOrderStatus();
    }
}
