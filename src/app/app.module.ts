import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { MenuComponent } from './menu/menu.component';
import { CustomizeComponent } from './customize/customize.component';
import { CartComponent } from './cart/cart.component';
import { CheckoutComponent } from './checkout/checkout.component';

import { MenuDataService } from './shared/menu-data.service';
import { OrderService } from './shared/order.service';
import { KioskConfigService } from './shared/kiosk-config.service';

// LEGACY: Single giant NgModule — everything declared in one module.
// No feature modules, no lazy loading, no standalone components.
// All services are providedIn:'root' but also listed here for good measure.

@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    MenuComponent,
    CustomizeComponent,
    CartComponent,
    CheckoutComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [
    MenuDataService,
    OrderService,
    KioskConfigService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
