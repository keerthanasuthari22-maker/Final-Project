import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../services/cart/cart.service';
import { OrderService } from '../services/order/order.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {

  addressForm: FormGroup;
  cartItems: any[] = [];

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {
    this.addressForm = this.fb.group({
      fullName: ['', Validators.required],
      street: ['', Validators.required],
      city: ['', Validators.required],
      zipCode: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCart().subscribe((res: any) => {
      this.cartItems = res.items || [];
    });
  }

  increase(item: any) {
    this.cartService.updateQuantity(item.itemId, item.quantity + 1).subscribe(() => {
      this.loadCart();
    });
  }

  decrease(item: any) {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(item.itemId, item.quantity - 1).subscribe(() => {
        this.loadCart();
      });
    }
  }

  remove(itemId: number) {
    this.cartService.removeItem(itemId).subscribe(() => {
      this.loadCart();
    });
  }

  get totalPrice(): number {
    return this.cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  }

  proceedToPayment() {
    console.log('Proceed button clicked');

    if (this.addressForm.invalid) {
      alert('Please fill delivery address');
      return;
    }

    if (this.cartItems.length === 0) {
      alert('Cart is empty');
      return;
    }

    const address =
      this.addressForm.value.fullName + ', ' +
      this.addressForm.value.street + ', ' +
      this.addressForm.value.city + ' - ' +
      this.addressForm.value.zipCode;

    this.orderService.placeOrder(address).subscribe({
      next: (res: any) => {
        this.cartService.setTotalAmount(res.totalAmount);

        this.router.navigate(['/payment'], {
          queryParams: { orderId: res.orderId }
        });
      },
      error: (err) => {
        console.error(err);
        alert('Failed to place order');
      }
    });
  }
}
