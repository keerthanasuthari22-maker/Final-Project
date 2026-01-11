import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../../services/order/order.service';

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order-management.html',
  styleUrls: ['./order-management.css']
})
export class OrderManagementComponent implements OnInit {

  orders: any[] = [];
  statuses = ['PLACED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getAllOrders().subscribe({
      next: (res) => {
        this.orders = res;
      },
      error: (err) => {
        console.error('Order load failed', err);
      }
    });
  }

  changeStatus(orderId: number, status: string) {
    this.orderService.updateStatus(orderId, status).subscribe(() => {
      this.loadOrders();
    });
  }

  cancel(orderId: number) {
    if (confirm('Cancel this order?')) {
      this.orderService.cancelOrder(orderId).subscribe(() => {
        this.loadOrders();
      });
    }
  }
}
