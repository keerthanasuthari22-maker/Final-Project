import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class InvoiceService {

  private baseUrl = 'http://localhost:8899/api/invoices';

  constructor(private http: HttpClient) {}

  downloadInvoice(orderId: number) {
    const token = localStorage.getItem('token');

    return this.http.get(`${this.baseUrl}/${orderId}`, {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + token
      }),
      responseType: 'blob'
    });
  }
}
