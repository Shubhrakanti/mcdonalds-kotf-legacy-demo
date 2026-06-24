import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuDataService } from '../shared/menu-data.service';
import { OrderService } from '../shared/order.service';
import { KioskConfigService } from '../shared/kiosk-config.service';
import { flashAddToCart, animateCartBadge, scrollToTop, fadeInElement } from '../shared/legacy-helpers';

// LEGACY: Monolithic component — 300+ lines doing EVERYTHING:
// category navigation, item grid, search/filter, add-to-cart logic,
// cart summary bar, all in one file. Should be decomposed into
// separate components: CategoryTabs, ItemGrid, ItemCard, CartBar, SearchBar.

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html'
})
export class MenuComponent implements OnInit {

  // LEGACY: all state in one component, `any` types everywhere
  allItems: any[] = [];
  filteredItems: any[] = [];
  categories: any[] = [];
  selectedCategory: any = '';
  searchQuery: any = '';
  cartCount: any = 0;
  cartTotal: any = 0;
  showSearch: any = false;

  // LEGACY: no typed interfaces, raw any arrays
  cartItems: any[] = [];

  constructor(
    private menuDataService: MenuDataService,
    private orderService: OrderService,
    private router: Router,
    public config: KioskConfigService
  ) {
    // LEGACY: manual subscribe with no unsubscribe / takeUntil cleanup
    this.orderService.cartItems.subscribe(items => {
      this.cartItems = items;
      this.cartCount = this.orderService.getCartCount();
    });

    this.orderService.orderTotal.subscribe(total => {
      this.cartTotal = total;
    });
  }

  ngOnInit() {
    // LEGACY: load all data in init, no lazy loading
    this.allItems = this.menuDataService.getAllItems();
    this.categories = this.menuDataService.getCategories();

    // LEGACY: default to first category
    if (this.categories.length > 0) {
      this.selectedCategory = this.categories[0];
      this.filterByCategory(this.selectedCategory);
    } else {
      this.filteredItems = this.allItems;
    }

    // LEGACY: jQuery DOM animation on init
    fadeInElement('.menu-container');

    console.log('MenuComponent loaded — ' + this.allItems.length + ' items, ' + this.categories.length + ' categories');
  }

  // LEGACY: category filtering logic embedded in the monolith
  filterByCategory(category: any) {
    this.selectedCategory = category;
    this.searchQuery = '';
    this.showSearch = false;

    if (category == 'All') {
      this.filteredItems = this.allItems;
    } else {
      this.filteredItems = this.menuDataService.getItemsByCategory(category);
    }

    // LEGACY: jQuery scroll
    scrollToTop();

    console.log('Filtered to category: ' + category + ' — ' + this.filteredItems.length + ' items');
  }

  // LEGACY: search logic embedded in the monolith
  toggleSearch() {
    this.showSearch = !this.showSearch;
    if (!this.showSearch) {
      this.searchQuery = '';
      this.filterByCategory(this.selectedCategory);
    }
  }

  onSearchChange() {
    if (this.searchQuery && this.searchQuery.length > 0) {
      this.filteredItems = this.menuDataService.searchItems(this.searchQuery);
      this.selectedCategory = '';
    } else {
      if (this.selectedCategory) {
        this.filterByCategory(this.selectedCategory);
      } else {
        this.filteredItems = this.allItems;
      }
    }
  }

  // LEGACY: add-to-cart logic in the menu component instead of a cart service/component
  quickAddToCart(item: any) {
    this.orderService.addItem(item, 1, this.config.defaultSize, []);

    // LEGACY: jQuery DOM manipulation for flash effect
    flashAddToCart();
    animateCartBadge();

    console.log('Quick-added to cart: ' + item.name);
  }

  // LEGACY: navigate to full-screen customize route (not an overlay)
  goToCustomize(item: any) {
    this.router.navigate(['/customize', item.id]);
  }

  // LEGACY: navigate to cart page
  goToCart() {
    this.router.navigate(['/cart']);
  }

  // LEGACY: navigate back to welcome
  goBack() {
    this.router.navigate(['/']);
  }

  // LEGACY: price formatting duplicated here instead of using a pipe
  formatPrice(price: any): string {
    return '$' + parseFloat(price).toFixed(2);
  }

  // LEGACY: get category icon — hardcoded switch with magic strings
  getCategoryIcon(category: any): string {
    switch(category) {
      case 'Burgers': return '🍔';
      case 'Chicken & Fish': return '🍗';
      case 'Fries & Sides': return '🍟';
      case 'Desserts': return '🍦';
      case 'Drinks': return '🥤';
      case 'Happy Meal': return '🎁';
      default: return '🍽️';
    }
  }

  // LEGACY: calculate calories display — should be a pipe
  getCaloriesDisplay(item: any): string {
    if (this.config.showCalories && item.calories) {
      return item.calories + ' Cal';
    }
    return '';
  }

  // LEGACY: check if item is in cart — iterating every time, no map/set
  isInCart(item: any): boolean {
    for (var i = 0; i < this.cartItems.length; i++) {
      if (this.cartItems[i].id == item.id) {
        return true;
      }
    }
    return false;
  }

  // LEGACY: get count of specific item in cart
  getItemCartCount(item: any): number {
    var count = 0;
    for (var i = 0; i < this.cartItems.length; i++) {
      if (this.cartItems[i].id == item.id) {
        count += this.cartItems[i].quantity;
      }
    }
    return count;
  }

  // LEGACY: track by function — but still using index in some places
  trackByItemId(index: any, item: any): any {
    return item.id;
  }

  // LEGACY: image error handler — inline fallback
  onImageError(event: any) {
    event.target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22200%22%20height%3D%22200%22%3E%3Crect%20fill%3D%22%23FFC72C%22%20width%3D%22200%22%20height%3D%22200%22%2F%3E%3Ctext%20fill%3D%22%23DA291C%22%20font-family%3D%22Arial%22%20font-size%3D%2260%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%20dominant-baseline%3D%22central%22%3EM%3C%2Ftext%3E%3C%2Fsvg%3E';
  }

  // LEGACY: duplicated helper to get item description truncated
  getTruncatedDescription(item: any, maxLen: any): string {
    if (!item.description) return '';
    if (item.description.length <= maxLen) return item.description;
    return item.description.substring(0, maxLen) + '...';
  }

  // LEGACY: helper to determine grid columns — hardcoded breakpoints
  getGridColumns(): number {
    if (typeof window !== 'undefined') {
      if (window.innerWidth > 1200) return 4;
      if (window.innerWidth > 800) return 3;
      return 2;
    }
    return 3;
  }

  // LEGACY: build table rows from items — imperatively building arrays for table layout
  getTableRows(): any[][] {
    var cols = this.getGridColumns();
    var rows = [];
    var currentRow = [];
    for (var i = 0; i < this.filteredItems.length; i++) {
      currentRow.push(this.filteredItems[i]);
      if (currentRow.length == cols) {
        rows.push(currentRow);
        currentRow = [];
      }
    }
    if (currentRow.length > 0) {
      // pad with nulls
      while (currentRow.length < cols) {
        currentRow.push(null);
      }
      rows.push(currentRow);
    }
    return rows;
  }
}
