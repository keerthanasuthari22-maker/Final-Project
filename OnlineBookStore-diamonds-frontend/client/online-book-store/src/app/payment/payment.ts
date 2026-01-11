import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { PaymentService } from '../services/payment/payment.service';
import { CartService } from '../services/cart/cart.service';
import { OrderService } from '../services/order/order.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class PaymentComponent {

  paymentForm!: FormGroup;
  totalAmount!: number;
  orderId!: number;
  paymentSuccess = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private cartService: CartService,
    private orderService: OrderService
  ) {

    this.totalAmount = this.cartService.getTotalAmount();

    this.paymentForm = this.fb.group({
      orderId: [null, Validators.required],
      paymentMethod: ['CREDIT_CARD', Validators.required],
      cardHolderName: ['', Validators.required],
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$')]],
      expiry: ['', Validators.required],
      cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3,4}$')]]
    });

    this.route.queryParams.subscribe(params => {
      this.orderId = params['orderId'];
      this.paymentForm.patchValue({ orderId: this.orderId });
    });
  }

  onPay() {
    if (this.paymentForm.invalid) return;

    this.paymentService.makePayment(this.paymentForm.value).subscribe({
      next: () => {
        alert('Payment Successful!');
        this.paymentSuccess = true;
      },
      error: (err) => {
        alert('Payment Failed: ' + err.error?.message);
      }
    });
  }

  downloadInvoice() {
    this.orderService.downloadInvoice(this.orderId).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice_${this.orderId}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }
}
