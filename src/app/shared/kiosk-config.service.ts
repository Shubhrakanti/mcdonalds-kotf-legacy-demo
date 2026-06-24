import { Injectable } from '@angular/core';

// LEGACY: Magic strings and hardcoded configuration values everywhere.
// No environment-based config, no typed config interface, no config validation.

@Injectable({
  providedIn: 'root'
})
export class KioskConfigService {

  // LEGACY: magic strings for kiosk branding
  kioskTitle = "McDonald's";
  kioskSubtitle = "I'm Lovin' It";
  kioskVersion = '1.0.0-legacy';
  kioskLocation = 'Store #12345';
  kioskId = 'KIOSK-A';

  // LEGACY: hardcoded color values — no CSS variables, no design tokens
  primaryColor = '#DA291C';
  secondaryColor = '#FFC72C';
  backgroundColor = '#FFFFFF';
  textColor = '#292929';
  lightGray = '#F0F0F0';
  darkGray = '#666666';

  // LEGACY: hardcoded URLs and paths
  logoUrl = 'https://www.mcdonalds.com/content/dam/sites/usa/nfl/icons/arches-logo_108x108.jpg';
  bannerText = 'Welcome to McDonald\'s!';
  footerText = '2024 McDonald\'s Corporation — Demo Only';
  attractScreenMessage = 'Touch Anywhere to Start Your Order';

  // LEGACY: hardcoded tax and currency config
  taxRate = 0.0875;
  currencySymbol = '$';
  currencyCode = 'USD';

  // LEGACY: magic strings for order flow
  orderPrefix = 'MCD-';
  defaultSize = 'Regular';
  defaultQuantity = 1;

  // LEGACY: feature flags as plain booleans — no feature flag service
  enableAnimations = true;
  enableSounds = false;
  enableAccessibility = false;
  showCalories = true;
  showNutritionInfo = false;

  // LEGACY: timeout values as magic numbers
  attractScreenTimeout = 30000;
  orderTimeout = 300000;
  checkoutTimeout = 60000;

  constructor() {
    console.log('KioskConfigService loaded — store ' + this.kioskLocation + ' kiosk ' + this.kioskId);
  }

  getWelcomeMessage(): string {
    return this.bannerText;
  }

  getTagline(): string {
    return this.kioskSubtitle;
  }

  formatPrice(price: any): string {
    return this.currencySymbol + parseFloat(price).toFixed(2);
  }

  getTaxLabel(): string {
    return 'Tax (' + (this.taxRate * 100).toFixed(2) + '%)';
  }
}
