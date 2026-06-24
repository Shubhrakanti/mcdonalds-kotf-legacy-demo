import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../shared/order.service';
import { KioskConfigService } from '../shared/kiosk-config.service';
import { fadeInElement } from '../shared/legacy-helpers';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {

  orderNumber: any = '';
  total: any = 0;
  isProcessing: any = false;
  isConfirmed: any = false;

  constructor(
    private orderService: OrderService,
    private router: Router,
    public config: KioskConfigService
  ) {}

  ngOnInit() {
    this.total = this.orderService.getTotal();

    // LEGACY: if cart is empty, go back to menu
    if (this.orderService.getCartCount() === 0) {
      this.router.navigate(['/menu']);
      return;
    }

    fadeInElement('.checkout-container');
  }

  placeOrder() {
    this.isProcessing = true;

    // LEGACY: fake processing delay with setTimeout
    setTimeout(() => {
      this.orderNumber = this.orderService.generateOrderNumber();
      this.isProcessing = false;
      this.isConfirmed = true;
      this.orderService.clearCart();

      fadeInElement('.confirmation-panel');
      console.log('Order placed: ' + this.orderNumber);
    }, 2000);
  }

  startNewOrder() {
    this.router.navigate(['/']);
  }

  formatPrice(price: any): string {
    return '$' + parseFloat(price).toFixed(2);
  }
}
