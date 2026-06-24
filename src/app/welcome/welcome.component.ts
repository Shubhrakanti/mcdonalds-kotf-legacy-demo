import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { KioskConfigService } from '../shared/kiosk-config.service';
import { fadeInBanner, fadeInElement } from '../shared/legacy-helpers';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html'
})
export class WelcomeComponent implements OnInit {

  kioskTitle: any;
  tagline: any;

  constructor(
    private router: Router,
    public config: KioskConfigService
  ) {
    this.kioskTitle = this.config.kioskTitle;
    this.tagline = this.config.getTagline();
  }

  ngOnInit() {
    // LEGACY: jQuery DOM manipulation in Angular lifecycle
    fadeInBanner();
    fadeInElement('.welcome-tagline');
    fadeInElement('.start-order-btn');
  }

  startOrder() {
    this.router.navigate(['/menu']);
  }
}
