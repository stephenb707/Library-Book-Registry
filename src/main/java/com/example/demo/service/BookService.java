package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.entity.Book;
import com.example.demo.repo.Bookrepo;

@Service
public class BookService {
    Bookrepo bookrepo;

    public BookService(Bookrepo bookrepo) {
        this.bookrepo = bookrepo;
    }

    public List<Book> getAllBooks() {
        return bookrepo.findAll();
    }

    public Book getBookById(Long id) {
        return bookrepo.findById(id)
        .orElseThrow(() -> new RuntimeException("Book not found"));
    }

    public Book createBook(Book book) {
        return bookrepo.save(book);
    }
}
