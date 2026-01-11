import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReviewService {

  private baseUrl = environment.apiBaseUrl + '/reviews';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: 'Bearer ' + token
    });
  }

  submitReview(bookId: number, rating: number, comment: string) {
    return this.http.post(
      this.baseUrl,
      { bookId, rating, comment },
      { headers: this.getHeaders() }
    );
  }

  getReviews(bookId: number) {
    return this.http.get(`${this.baseUrl}/book/${bookId}`);
  }
}
