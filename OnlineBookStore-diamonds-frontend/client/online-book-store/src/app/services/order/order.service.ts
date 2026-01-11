import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OrderService {

  private userUrl = 'http://localhost:8899/api/orders';
  private adminUrl = 'http://localhost:8899/api/admin/orders';
  private invoiceUrl = 'http://localhost:8899/api/invoices';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + token
      })
    };
  }

  // ================= USER =================

  placeOrder(address: string): Observable<any> {
    return this.http.post(`${this.userUrl}/place`, address, this.getHeaders());
  }

  cancelOrder(orderId: number): Observable<any> {
    return this.http.put(`${this.userUrl}/cancel/${orderId}`, {}, this.getHeaders());
  }

  getMyOrders(): Observable<any[]> {
    return this.http.get<any[]>(this.userUrl, this.getHeaders());
  }

  getOrder(orderId: number): Observable<any> {
    return this.http.get(`${this.userUrl}/${orderId}`, this.getHeaders());
  }

  // 📄 DOWNLOAD INVOICE (PDF)
  downloadInvoice(orderId: number): Observable<Blob> {
    return this.http.get(`${this.invoiceUrl}/${orderId}`, {
      headers: this.getHeaders().headers,
      responseType: 'blob'
    });
  }

  // ================= ADMIN =================

  getAllOrders(): Observable<any[]> {
    return this.http.get<any[]>(this.adminUrl, this.getHeaders());
  }

  updateStatus(orderId: number, status: string): Observable<any> {
    return this.http.put(`${this.adminUrl}/${orderId}/status?status=${status}`, {}, this.getHeaders());
  }

  adminCancel(orderId: number): Observable<any> {
    return this.http.put(`${this.adminUrl}/${orderId}/status?status=CANCELLED`, {}, this.getHeaders());
  }
}
