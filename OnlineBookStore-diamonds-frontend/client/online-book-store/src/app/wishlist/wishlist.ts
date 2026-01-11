import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../services/wishlist/wishlist.service';

interface WishlistItem {
  itemId: number;
  bookId: number;
  title: string;
  price: number;
  imageUrl: string;
}

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.html',
  styleUrls: ['./wishlist.css']
})
export class WishlistComponent implements OnInit {

  wishlistItems: WishlistItem[] = [];

  constructor(private wishlistService: WishlistService) {}

  ngOnInit(): void {
    this.loadWishlist();
  }

  loadWishlist() {
    this.wishlistService.getWishlist().subscribe((res: any) => {
      this.wishlistItems = res.items || [];
    });
  }

  removeFromWishlist(itemId: number) {
    this.wishlistService.removeFromWishlist(itemId).subscribe((res: any) => {
      this.wishlistItems = res.items || [];
    });
  }

  moveToCart(itemId: number) {
    this.wishlistService.moveToCart(itemId).subscribe((res: any) => {
      this.wishlistItems = res.items || [];
      alert('Book moved to cart');
    });
  }
}
