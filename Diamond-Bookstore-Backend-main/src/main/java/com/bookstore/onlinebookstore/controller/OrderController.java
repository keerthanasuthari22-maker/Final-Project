package com.bookstore.onlinebookstore.controller;

import com.bookstore.onlinebookstore.dto.OrderRequestDTO;
import com.bookstore.onlinebookstore.dto.OrderResponseDTO;
import com.bookstore.onlinebookstore.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:4200")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // 📦 Place Order
    @PostMapping("/place")
    public OrderResponseDTO placeOrder(@RequestBody String address) {
        return orderService.placeOrder(address);
    }

    // ❌ Cancel Order (USER)
    @PutMapping("/cancel/{orderId}")
    public OrderResponseDTO cancelOrder(@PathVariable int orderId) {
        return orderService.cancelOrder(orderId);
    }

    // 👤 My Orders
    @GetMapping
    public List<OrderResponseDTO> myOrders() {
        return orderService.getMyOrders();
    }

    // 👤 Single Order
    @GetMapping("/{orderId}")
    public OrderResponseDTO getOrder(@PathVariable int orderId) {
        return orderService.getOrderForUser(orderId);
    }
}

