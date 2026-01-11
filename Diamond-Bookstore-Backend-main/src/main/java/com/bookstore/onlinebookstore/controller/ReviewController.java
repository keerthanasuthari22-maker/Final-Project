package com.bookstore.onlinebookstore.controller;

import com.bookstore.onlinebookstore.dto.*;
import com.bookstore.onlinebookstore.service.ReviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:4200")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    // ⭐ Submit review
    @PostMapping
    public ResponseEntity<String> submitReview(@RequestBody ReviewRequestDTO request) {
        reviewService.addReview(request);
        return ResponseEntity.ok("Review submitted successfully");
    }

    // 👀 View reviews by book
    @GetMapping("/book/{bookId}")
    public ResponseEntity<List<ReviewResponseDTO>> getReviews(@PathVariable int bookId) {
        return ResponseEntity.ok(reviewService.getReviewsByBook(bookId));
    }

    // ⭐ Average rating
    @GetMapping("/book/{bookId}/average")
    public ResponseEntity<Double> getAverageRating(@PathVariable int bookId) {
        return ResponseEntity.ok(reviewService.getAverageRating(bookId));
    }
}
