import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: 'Bearer ' + token
    });
  }

  getWishlist() {
    return this.http.get(`${this.baseUrl}/wishlist`, { headers: this.getHeaders() });
  }

  addToWishlist(bookId: number) {
    return this.http.post(`${this.baseUrl}/wishlist/add/${bookId}`, {}, { headers: this.getHeaders() });
  }

  removeFromWishlist(itemId: number) {
    return this.http.delete(`${this.baseUrl}/wishlist/remove/${itemId}`, { headers: this.getHeaders() });
  }

  moveToCart(itemId: number) {
    return this.http.post(`${this.baseUrl}/wishlist/move-to-cart/${itemId}`, {}, { headers: this.getHeaders() });
  }
}
