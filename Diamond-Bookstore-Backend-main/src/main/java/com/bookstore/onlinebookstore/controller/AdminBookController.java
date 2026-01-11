package com.bookstore.onlinebookstore.controller;

import com.bookstore.onlinebookstore.entity.Book;
import com.bookstore.onlinebookstore.service.BookService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/books")
public class AdminBookController {

    private final BookService bookService;

    public AdminBookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public List<Book> getAllBooksForAdmin() {
        return bookService.getAllBooksForAdmin();
    }

    @PostMapping
    public Book createBook(@RequestBody Book book) {
        return bookService.createBook(book);
    }

    @PutMapping("/{id}")
    public Book updateBook(@PathVariable int id, @RequestBody Book book) {
        return bookService.updateBook(id, book);
    }

    // 🔴 Disable (Soft Delete)
    @PutMapping("/{id}/disable")
    public void disableBook(@PathVariable int id) {
        bookService.disableBook(id);
    }

    // 🟢 Enable (Restore)
    @PutMapping("/{id}/enable")
    public void enableBook(@PathVariable int id) {
        bookService.enableBook(id);
    }
}
