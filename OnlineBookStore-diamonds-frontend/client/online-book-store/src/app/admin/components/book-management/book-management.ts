import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminBookService } from '../../../services/admin-book.service';

@Component({
  selector: 'app-book-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-management.html',
  styleUrls: ['./book-management.css']
})
export class BookManagementComponent implements OnInit {

  searchText = '';
  selectedCategory: number | null = null;
  sortOrder = '';

  showModal = false;
  isEditMode = false;

  books: any[] = [];
  categories: any[] = [];

  bookForm: any = this.emptyBook();

  constructor(private bookService: AdminBookService) {}

  ngOnInit(): void {
    console.log('ADMIN BOOK PAGE LOADED');
    this.loadBooks();
    this.loadCategories();
  }

  loadBooks() {
    this.bookService.getAllBooksForAdmin().subscribe(res => {
      this.books = res;
    });
  }

  loadCategories() {
    this.bookService.getCategories().subscribe(res => {
      this.categories = res;
    });
  }

  filteredBooks() {
    let list = this.books.filter(b =>
      b.title.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedCategory ? b.category.id === this.selectedCategory : true)
    );

    if (this.sortOrder === 'low') list.sort((a, b) => a.price - b.price);
    if (this.sortOrder === 'high') list.sort((a, b) => b.price - a.price);

    return list;
  }

  openAdd() {
    this.bookForm = this.emptyBook();
    this.isEditMode = false;
    this.showModal = true;
  }

  openEdit(book: any) {
    this.bookForm = JSON.parse(JSON.stringify(book));
    this.isEditMode = true;
    this.showModal = true;
  }

  saveBook() {
    if (this.isEditMode) {
      this.bookService.updateBook(this.bookForm.id, this.bookForm).subscribe(() => {
        this.loadBooks();
        this.closeModal();
      });
    } else {
      this.bookService.addBook(this.bookForm).subscribe(() => {
        this.loadBooks();
        this.closeModal();
      });
    }
  }

  disableBook(id: number) {
    this.bookService.disableBook(id).subscribe(() => {
      this.loadBooks();
    });
  }

  enableBook(id: number) {
    this.bookService.enableBook(id).subscribe(() => {
      this.loadBooks();
    });
  }

  closeModal() {
    this.showModal = false;
  }

  emptyBook() {
    return {
      id: null,
      title: '',
      author: '',
      price: 0,
      stockQuantity: 0,
      description: '',
      imageUrl: '',
      active: true,
      category: { id: null }
    };
  }
}
