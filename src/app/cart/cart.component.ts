import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../shared/order.service';
import { KioskConfigService } from '../shared/kiosk-config.service';
import { fadeInElement, scrollToTop } from '../shared/legacy-helpers';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];
  subtotal: any = 0;
  tax: any = 0;
  total: any = 0;

  constructor(
    private orderService: OrderService,
    private router: Router,
    public config: KioskConfigService
  ) {
    // LEGACY: manual subscribe, no unsubscribe cleanup
    this.orderService.cartItems.subscribe(items => {
      this.cartItems = items;
      this.recalc();
    });
  }

  ngOnInit() {
    this.recalc();
    fadeInElement('.cart-container');
    scrollToTop();
  }

  recalc() {
    this.subtotal = this.orderService.getSubtotal();
    this.tax = this.orderService.getTax();
    this.total = this.orderService.getTotal();
  }

  increaseQty(index: any) {
    var item = this.cartItems[index];
    this.orderService.updateQuantity(index, item.quantity + 1);
    this.recalc();
  }

  decreaseQty(index: any) {
    var item = this.cartItems[index];
    this.orderService.updateQuantity(index, item.quantity - 1);
    this.recalc();
  }

  removeItem(index: any) {
    this.orderService.removeItem(index);
    this.recalc();
  }

  clearCart() {
    this.orderService.clearCart();
    this.recalc();
  }

  goToMenu() {
    this.router.navigate(['/menu']);
  }

  goToCheckout() {
    if (this.cartItems.length === 0) return;
    this.router.navigate(['/checkout']);
  }

  formatPrice(price: any): string {
    return '$' + parseFloat(price).toFixed(2);
  }
}
