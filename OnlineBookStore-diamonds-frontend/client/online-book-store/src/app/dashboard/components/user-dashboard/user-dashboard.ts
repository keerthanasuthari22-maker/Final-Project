import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterModule } from '@angular/router';
import { BookService } from '../../../services/book/book.service';
import { CartService } from '../../../services/cart/cart.service';
import { WishlistService } from '../../../services/wishlist/wishlist.service';

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  imageUrl: string;
  category: {
    name: string;
  };
}

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink,RouterModule],
  templateUrl: './user-dashboard.html',
  styleUrls: ['./user-dashboard.css']
})
export class DashboardComponent implements OnInit {

  searchQuery: string = '';
  selectedGenre: string = 'All';
  genres: string[] = ['All'];

  books: Book[] = [];

  constructor(
    private bookService: BookService,
    private cartService: CartService,
    private wishlistService: WishlistService
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getAllBooks().subscribe((data: Book[]) => {
      this.books = data;

      const uniqueCategories = new Set<string>();
      data.forEach((b: Book) => {
        if (b.category?.name) {
          uniqueCategories.add(b.category.name);
        }
      });

      this.genres = ['All', ...Array.from(uniqueCategories)];
    });
  }

  get filteredBooks(): Book[] {
    return this.books.filter(book =>
      (this.selectedGenre === 'All' || book.category?.name === this.selectedGenre) &&
      (book.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
       book.author.toLowerCase().includes(this.searchQuery.toLowerCase()))
    );
  }

 addToCart(bookId: number) {
  this.cartService.addToCart(bookId, 1).subscribe({
    next: () => alert('Book added to cart successfully!'),
    error: () => alert('Please login to add items to cart')
  });
}


  addToWishlist(bookId: number) {
  this.wishlistService.addToWishlist(bookId).subscribe({
    next: () => alert('Added to wishlist ❤️'),
    error: () => alert('Login required')
  });
}


  logout() {
    localStorage.removeItem('token');
    alert('Logged out successfully');
  }
}
