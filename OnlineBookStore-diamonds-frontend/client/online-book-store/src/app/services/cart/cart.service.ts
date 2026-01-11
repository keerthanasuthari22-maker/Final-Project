import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private baseUrl = environment.apiBaseUrl;

  // 🔥 Holds total amount across pages
  private totalAmountSubject = new BehaviorSubject<number>(0);
  totalAmount$ = this.totalAmountSubject.asObservable();

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: 'Bearer ' + token
    });
  }

  // 🔥 Set total from CartComponent
  setTotalAmount(amount: number) {
    this.totalAmountSubject.next(amount);
  }

  // 🔥 Get total in PaymentComponent
  getTotalAmount(): number {
    return this.totalAmountSubject.getValue();
  }

  addToCart(bookId: number, quantity: number = 1) {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: 'Bearer ' + token
    });

    return this.http.post(
      `${this.baseUrl}/cart/add?bookId=${bookId}&quantity=${quantity}`,
      {},
      { headers }
    );
  }

  getCart() {
    return this.http.get(`${this.baseUrl}/cart`, { headers: this.getHeaders() });
  }

  updateQuantity(itemId: number, quantity: number) {
    return this.http.put(
      `${this.baseUrl}/cart/update?itemId=${itemId}&quantity=${quantity}`,
      {},
      { headers: this.getHeaders() }
    );
  }

  removeItem(itemId: number) {
    return this.http.delete(
      `${this.baseUrl}/cart/remove?itemId=${itemId}`,
      { headers: this.getHeaders() }
    );
  }
}
