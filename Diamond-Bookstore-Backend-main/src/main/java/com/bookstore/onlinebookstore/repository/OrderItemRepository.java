package com.bookstore.onlinebookstore.repository;

import com.bookstore.onlinebookstore.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Integer> {

    @Query("""
SELECT b.category.name, SUM(oi.quantity * oi.price)
FROM OrderItem oi
JOIN oi.book b
GROUP BY b.category.name
""")
List<Object[]> getCategorySales();

@Query("""
SELECT b.title, SUM(oi.quantity)
FROM OrderItem oi
JOIN oi.book b
GROUP BY b.title
ORDER BY SUM(oi.quantity) DESC
""")
List<Object[]> getTopSellingBooks();

}
