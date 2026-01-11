package com.bookstore.onlinebookstore.repository;

import com.bookstore.onlinebookstore.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Sort;
import java.util.List;

public interface BookRepository extends JpaRepository<Book, Integer> {

    List<Book> findByActiveTrue();

    List<Book> findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseAndActiveTrue(
            String title, String author, Sort sort);

    List<Book> findByCategory_IdAndActiveTrue(int categoryId, Sort sort);

    List<Book> findByCategory_IdAndTitleContainingIgnoreCaseAndActiveTrue(
            int categoryId, String keyword, Sort sort);
}
