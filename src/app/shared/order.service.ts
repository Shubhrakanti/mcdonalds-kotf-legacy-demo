import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// LEGACY: Global mutable state with raw BehaviorSubjects.
// Components reach directly into this service — no Input/Output pattern.
// Cart items are mutated in place (push, splice) with no immutability.

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  // LEGACY: public mutable BehaviorSubject — any component can mutate directly
  cartItems: BehaviorSubject<any[]> = new BehaviorSubject([]);
  orderTotal: BehaviorSubject<number> = new BehaviorSubject(0);
  orderNumber: BehaviorSubject<string> = new BehaviorSubject('');

  // LEGACY: raw mutable array reference
  private items: any[] = [];

  constructor() {
    console.log('OrderService initialized — global mutable state active');
  }

  addItem(item: any, quantity: any, size: any, removedIngredients: any) {
    // LEGACY: direct push onto mutable array, no spread operator, no immutability
    var cartItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: quantity || 1,
      size: size || 'Regular',
      removedIngredients: removedIngredients || [],
      lineTotal: 0
    };

    // LEGACY: size price adjustments with magic numbers
    if (size == 'Large') {
      cartItem.price = item.price + 1.00;
    } else if (size == 'Small') {
      cartItem.price = item.price - 0.50;
    } else if (size == 'Double') {
      cartItem.price = item.price + 2.00;
    } else if (size == '20 pc') {
      cartItem.price = item.price + 4.00;
    } else if (size == '6 pc') {
      cartItem.price = item.price - 1.50;
    } else if (size == 'Snack Size') {
      cartItem.price = item.price - 1.00;
    } else if (size == '6 pc') {
      cartItem.price = item.price + 1.00;
    }

    cartItem.lineTotal = cartItem.price * cartItem.quantity;

    // LEGACY: push directly, no copy
    this.items.push(cartItem);
    this.cartItems.next(this.items);
    this.recalcTotal();

    console.log('Added to cart: ' + cartItem.name + ' x' + cartItem.quantity + ' (' + size + ')');
  }

  removeItem(index: any) {
    // LEGACY: direct splice mutation
    this.items.splice(index, 1);
    this.cartItems.next(this.items);
    this.recalcTotal();
  }

  updateQuantity(index: any, newQty: any) {
    if (newQty < 1) {
      this.removeItem(index);
      return;
    }
    // LEGACY: direct mutation of item in array
    this.items[index].quantity = newQty;
    this.items[index].lineTotal = this.items[index].price * newQty;
    this.cartItems.next(this.items);
    this.recalcTotal();
  }

  clearCart() {
    this.items = [];
    this.cartItems.next(this.items);
    this.recalcTotal();
  }

  getCartCount(): number {
    var count = 0;
    for (var i = 0; i < this.items.length; i++) {
      count = count + this.items[i].quantity;
    }
    return count;
  }

  private recalcTotal() {
    var total = 0;
    for (var i = 0; i < this.items.length; i++) {
      total = total + this.items[i].lineTotal;
    }
    this.orderTotal.next(total);
  }

  generateOrderNumber(): string {
    // LEGACY: magic string order number generation
    var num = 'MCD-' + Math.floor(Math.random() * 9000 + 1000) + '-' + Date.now().toString().slice(-4);
    this.orderNumber.next(num);
    return num;
  }

  getSubtotal(): number {
    var sub = 0;
    for (var i = 0; i < this.items.length; i++) {
      sub += this.items[i].lineTotal;
    }
    return sub;
  }

  getTax(): number {
    // LEGACY: hardcoded tax rate magic number
    return this.getSubtotal() * 0.0875;
  }

  getTotal(): number {
    return this.getSubtotal() + this.getTax();
  }
}
