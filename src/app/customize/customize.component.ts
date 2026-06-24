import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuDataService } from '../shared/menu-data.service';
import { OrderService } from '../shared/order.service';
import { KioskConfigService } from '../shared/kiosk-config.service';
import { flashAddToCart, animateCartBadge, fadeInElement } from '../shared/legacy-helpers';

// LEGACY: Full-screen takeover route for item customization.
// Should be a modal/overlay/popover, but instead navigates to /customize/:id.

@Component({
  selector: 'app-customize',
  templateUrl: './customize.component.html'
})
export class CustomizeComponent implements OnInit {

  item: any = null;
  selectedSize: any = '';
  quantity: any = 1;
  removedIngredients: any[] = [];
  allIngredients: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private menuDataService: MenuDataService,
    private orderService: OrderService,
    public config: KioskConfigService
  ) {}

  ngOnInit() {
    // LEGACY: manual subscribe, no unsubscribe
    this.route.params.subscribe(params => {
      var itemId = params['id'];
      this.item = this.menuDataService.getItemById(itemId);

      if (!this.item) {
        console.error('Item not found: ' + itemId);
        this.router.navigate(['/menu']);
        return;
      }

      // LEGACY: set defaults from item
      this.selectedSize = this.item.sizes && this.item.sizes.length > 0 ? this.item.sizes[0] : 'Regular';
      this.quantity = 1;
      this.removedIngredients = [];
      this.allIngredients = this.item.ingredients ? this.item.ingredients.slice() : [];

      console.log('Customizing: ' + this.item.name);
    });

    // LEGACY: jQuery fadeIn
    fadeInElement('.customize-container');
  }

  selectSize(size: any) {
    this.selectedSize = size;
  }

  increaseQuantity() {
    if (this.quantity < 10) {
      this.quantity++;
    }
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  toggleIngredient(ingredient: any) {
    var idx = this.removedIngredients.indexOf(ingredient);
    if (idx === -1) {
      this.removedIngredients.push(ingredient);
    } else {
      this.removedIngredients.splice(idx, 1);
    }
  }

  isIngredientRemoved(ingredient: any): boolean {
    return this.removedIngredients.indexOf(ingredient) !== -1;
  }

  addToOrder() {
    if (!this.item) return;

    this.orderService.addItem(this.item, this.quantity, this.selectedSize, this.removedIngredients);

    // LEGACY: jQuery flash
    flashAddToCart();
    animateCartBadge();

    this.router.navigate(['/menu']);
  }

  goBack() {
    this.router.navigate(['/menu']);
  }

  // LEGACY: price calc duplicated here instead of centralized
  getAdjustedPrice(): number {
    if (!this.item) return 0;
    var price = this.item.price;
    if (this.selectedSize == 'Large') price += 1.00;
    if (this.selectedSize == 'Small') price -= 0.50;
    if (this.selectedSize == 'Double') price += 2.00;
    if (this.selectedSize == '20 pc') price += 4.00;
    if (this.selectedSize == '6 pc') price -= 1.50;
    if (this.selectedSize == 'Snack Size') price -= 1.00;
    return price;
  }

  getLineTotal(): number {
    return this.getAdjustedPrice() * this.quantity;
  }

  formatPrice(price: any): string {
    return '$' + parseFloat(price).toFixed(2);
  }
}
