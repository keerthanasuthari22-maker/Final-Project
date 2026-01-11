import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminAnalyticsService {

  private baseUrl = 'http://localhost:8899/api/admin/analytics';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); // your login saves token here
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getMonthlySales(): Observable<any> {
    return this.http.get(`${this.baseUrl}/monthly-sales`, { headers: this.getHeaders() });
  }

  getCategorySales(): Observable<any> {
    return this.http.get(`${this.baseUrl}/category-sales`, { headers: this.getHeaders() });
  }

  getOrderStatus(): Observable<any> {
    return this.http.get(`${this.baseUrl}/order-status`, { headers: this.getHeaders() });
  }

  getTopBooks(): Observable<any> {
    return this.http.get(`${this.baseUrl}/top-books`, { headers: this.getHeaders() });
  }
}
