// LEGACY: jQuery-based DOM manipulation helpers.
// This file uses jQuery directly for animations and DOM effects.
// In a modern app, these would be Angular animations or CSS transitions.

declare var $: any;
declare var jQuery: any;

// LEGACY: helper to safely get jQuery reference
function getJQuery(): any {
  if (typeof $ !== 'undefined') return $;
  if (typeof jQuery !== 'undefined') return jQuery;
  return null;
}

// LEGACY: Direct DOM manipulation with jQuery — bypasses Angular's change detection
export function fadeInBanner() {
  var jq = getJQuery();
  if (!jq) { console.warn('jQuery not available for fadeInBanner'); return; }
  jq(document).ready(function() {
    jq('.kiosk-banner').hide().fadeIn(800);
  });
}

export function fadeInElement(selector: any) {
  var jq = getJQuery();
  if (!jq) return;
  jq(selector).hide().fadeIn(600);
}

export function slideDownElement(selector: any) {
  var jq = getJQuery();
  if (!jq) return;
  jq(selector).hide().slideDown(400);
}

export function pulseElement(selector: any) {
  var jq = getJQuery();
  if (!jq) return;
  jq(selector).animate({ opacity: 0.5 }, 300).animate({ opacity: 1.0 }, 300);
}

export function flashAddToCart() {
  // LEGACY: jQuery animation for "added to cart" flash effect
  var jq = getJQuery();
  if (!jq) return;
  var $flash = jq('<div class="cart-flash-overlay" style="position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(255,199,44,0.3);z-index:9999;pointer-events:none;"></div>');
  jq('body').append($flash);
  $flash.fadeIn(200).delay(300).fadeOut(400, function() {
    $flash.remove();
  });
}

export function animateCartBadge() {
  // LEGACY: DOM manipulation to animate cart badge
  var jq = getJQuery();
  if (!jq) return;
  var $badge = jq('.cart-badge');
  $badge.addClass('cart-badge-bounce');
  setTimeout(function() {
    $badge.removeClass('cart-badge-bounce');
  }, 600);
}

export function scrollToTop() {
  // LEGACY: jQuery scroll animation
  var jq = getJQuery();
  if (!jq) {
    window.scrollTo(0, 0);
    return;
  }
  jq('html, body').animate({ scrollTop: 0 }, 400);
}

export function shakeElement(selector: any) {
  var jq = getJQuery();
  if (!jq) return;
  var $el = jq(selector);
  var originalPos = $el.css('margin-left');
  $el.animate({ 'margin-left': '-10px' }, 50)
     .animate({ 'margin-left': '10px' }, 50)
     .animate({ 'margin-left': '-5px' }, 50)
     .animate({ 'margin-left': '5px' }, 50)
     .animate({ 'margin-left': originalPos }, 50);
}

// LEGACY: global helper to format currency without using Angular pipes
export function formatCurrency(amount: any): string {
  return '$' + parseFloat(amount).toFixed(2);
}

// LEGACY: global helper to generate random order numbers
export function generateOrderId(): string {
  return 'MCD-' + Math.floor(Math.random() * 9000 + 1000);
}
