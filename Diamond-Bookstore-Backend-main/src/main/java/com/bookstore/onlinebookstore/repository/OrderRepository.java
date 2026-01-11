package com.bookstore.onlinebookstore.repository;

import com.bookstore.onlinebookstore.entity.Book;
import com.bookstore.onlinebookstore.entity.Order;
import com.bookstore.onlinebookstore.entity.OrderStatus;
import com.bookstore.onlinebookstore.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Integer> {

    // existing logic
    List<Order> findByUser(User user);

    boolean existsByUserAndItems_Book(User user, Book book);

    boolean existsByUserAndItems_BookAndStatus(User user, Book book, OrderStatus status);

    // ===================== CHARTS QUERIES =====================

    // 📅 Monthly Revenue
    @Query("""
        SELECT MONTH(o.createdAt), SUM(o.totalAmount)
        FROM Order o
        WHERE o.status = 'DELIVERED'
        GROUP BY MONTH(o.createdAt)
        ORDER BY MONTH(o.createdAt)
    """)
    List<Object[]> getMonthlySales();

    // 📦 Order Status Distribution
    @Query("""
        SELECT o.status, COUNT(o)
        FROM Order o
        GROUP BY o.status
    """)
    List<Object[]> getOrderStatusCount();
}
