import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminBookService {

  private adminUrl = 'http://localhost:8899/api/admin/books';
  private publicUrl = 'http://localhost:8899/api/books';
  private categoryUrl = 'http://localhost:8899/api/categories';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + token
      })
    };
  }

  // 🔐 ADMIN – get all books (active + disabled)
  getAllBooksForAdmin(): Observable<any[]> {
    return this.http.get<any[]>(this.adminUrl, this.getHeaders());
  }

  // 🌐 PUBLIC – get only active books
  getBooks(): Observable<any[]> {
    return this.http.get<any[]>(this.publicUrl);
  }

  // 🗂 Categories
  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(this.categoryUrl);
  }

  // ➕ Add book
  addBook(book: any) {
    return this.http.post(this.adminUrl, book, this.getHeaders());
  }

  // ✏ Update book
  updateBook(id: number, book: any) {
    return this.http.put(`${this.adminUrl}/${id}`, book, this.getHeaders());
  }

  // ❌ Soft delete (Disable)
  disableBook(id: number) {
    return this.http.put(`${this.adminUrl}/${id}/disable`, {}, this.getHeaders());
  }

  // ♻ Enable again
  enableBook(id: number) {
    return this.http.put(`${this.adminUrl}/${id}/enable`, {}, this.getHeaders());
  }
}
