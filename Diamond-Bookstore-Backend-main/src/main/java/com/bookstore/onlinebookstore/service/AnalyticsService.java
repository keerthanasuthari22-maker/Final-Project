package com.bookstore.onlinebookstore.service;

import com.bookstore.onlinebookstore.repository.OrderItemRepository;
import com.bookstore.onlinebookstore.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnalyticsService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;

    public AnalyticsService(OrderRepository orderRepository,
                            OrderItemRepository orderItemRepository) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
    }

    // 📅 Monthly Sales
    public List<Object[]> getMonthlySales() {
        return orderRepository.getMonthlySales();
    }

    // 📚 Category Sales
    public List<Object[]> getCategorySales() {
        return orderItemRepository.getCategorySales();
    }

    // 📦 Order Status Count
    public List<Object[]> getOrderStatus() {
        return orderRepository.getOrderStatusCount();
    }

    // 🔝 Top Books
    public List<Object[]> getTopBooks() {
        return orderItemRepository.getTopSellingBooks();
    }
}
