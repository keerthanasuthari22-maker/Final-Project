package com.bookstore.onlinebookstore.service;

import com.bookstore.onlinebookstore.entity.Book;
import com.bookstore.onlinebookstore.entity.Category;
import com.bookstore.onlinebookstore.repository.BookRepository;
import com.bookstore.onlinebookstore.repository.CategoryRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {

    private final BookRepository bookRepository;
    private final CategoryRepository categoryRepository;

    public BookService(BookRepository bookRepository,
                       CategoryRepository categoryRepository) {
        this.bookRepository = bookRepository;
        this.categoryRepository = categoryRepository;
    }

    // ================= ADMIN =================

    public List<Book> getAllBooksForAdmin() {
        return bookRepository.findAll(); // active + disabled
    }

    public Book createBook(Book book) {
        Category category = categoryRepository.findById(book.getCategory().getId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        book.setCategory(category);
        book.setActive(true);
        return bookRepository.save(book);
    }

    public Book updateBook(int id, Book updatedBook) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        book.setTitle(updatedBook.getTitle());
        book.setAuthor(updatedBook.getAuthor());
        book.setPrice(updatedBook.getPrice());
        book.setStockQuantity(updatedBook.getStockQuantity());
        book.setDescription(updatedBook.getDescription());
        book.setImageUrl(updatedBook.getImageUrl());

        if (updatedBook.getCategory() != null) {
            Category category = categoryRepository.findById(updatedBook.getCategory().getId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            book.setCategory(category);
        }

        return bookRepository.save(book);
    }

    // 🔴 Soft Delete
    public void disableBook(int id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
        book.setActive(false);
        bookRepository.save(book);
    }

    // 🟢 Enable back
    public void enableBook(int id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
        book.setActive(true);
        bookRepository.save(book);
    }

    // ================= USER =================

    public List<Book> getAllBooks() {
        return bookRepository.findByActiveTrue();
    }

    public Book getBookById(int id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        if (!book.isActive()) {
            throw new RuntimeException("Book is disabled");
        }
        return book;
    }

    public List<Book> searchBooks(String keyword, Integer categoryId, String sortBy, String direction) {

        Sort sort = Sort.by(
                "desc".equalsIgnoreCase(direction) ? Sort.Direction.DESC : Sort.Direction.ASC,
                sortBy != null ? sortBy : "title"
        );

        if (keyword != null && categoryId != null) {
            return bookRepository
                    .findByCategory_IdAndTitleContainingIgnoreCaseAndActiveTrue(categoryId, keyword, sort);
        }

        if (keyword != null) {
            return bookRepository
                    .findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseAndActiveTrue(keyword, keyword, sort);
        }

        if (categoryId != null) {
            return bookRepository
                    .findByCategory_IdAndActiveTrue(categoryId, sort);
        }

        return bookRepository.findByActiveTrue();
    }
}
