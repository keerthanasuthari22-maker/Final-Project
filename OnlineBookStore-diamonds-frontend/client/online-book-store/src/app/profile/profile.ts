import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { OrderService } from '../services/order/order.service';
import { ReviewService } from '../services/review/review.service';
import { InvoiceService } from '../services/invoice/invoice.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent implements OnInit {

  user = {
    name: 'User',
    email: 'user@mail.com',
    memberSince: '2025'
  };

  orders: any[] = [];

  constructor(
    private orderService: OrderService,
    private reviewService: ReviewService,
    private invoiceService: InvoiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getMyOrders().subscribe((res: any) => {
      this.orders = res;

      this.orders.forEach(order => {
        order.items.forEach((item: any) => {
          item.reviewLeft = false;
          item.rating = 0;
        });
      });
    });
  }

  cancelOrder(orderId: number) {
    if (!confirm('Are you sure you want to cancel this order?')) return;

    this.orderService.cancelOrder(orderId).subscribe({
      next: () => {
        alert('Order cancelled successfully');
        this.loadOrders();
      },
      error: err => {
        alert(err.error?.message || 'Failed to cancel order');
      }
    });
  }

  submitReview(item: any) {
    this.reviewService
      .submitReview(item.bookId, item.rating, 'Nice book')
      .subscribe({
        next: () => {
          alert('Review submitted successfully');
          item.reviewLeft = true;
        },
        error: err => {
          alert(err.error?.message || 'You can review only after delivery');
        }
      });
  }

  // 📄 DOWNLOAD INVOICE
  downloadInvoice(orderId: number) {
    this.invoiceService.downloadInvoice(orderId).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice_${orderId}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
