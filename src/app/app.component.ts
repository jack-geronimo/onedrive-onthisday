import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SetupComponent } from './components/setup/setup.component';
import { LoginComponent } from './components/login/login.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { MsalService } from '@azure/msal-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    SetupComponent,
    LoginComponent,
    GalleryComponent
  ],
  template: `
    <div class="app-container">
      <app-setup 
        *ngIf="!isConfigured" 
        (configured)="onConfigured()">
      </app-setup>
      
      <app-login 
        *ngIf="isConfigured && !isLoggedIn">
      </app-login>
      
      <app-gallery 
        *ngIf="isConfigured && isLoggedIn">
      </app-gallery>
    </div>
  `,
  styles: []
})
export class AppComponent {
  isConfigured = false;
  isLoggedIn = false;

  constructor(private authService: MsalService) {
    this.checkConfiguration();
    this.checkLoginStatus();
  }

  private checkConfiguration() {
    const clientId = localStorage.getItem('onedrive_client_id');
    this.isConfigured = !!clientId && clientId !== 'YOUR_CLIENT_ID_HERE';
  }

  private checkLoginStatus() {
    this.authService.instance.handleRedirectPromise().then(response => {
      const accounts = this.authService.instance.getAllAccounts();
      this.isLoggedIn = accounts.length > 0;
    });
  }

  onConfigured() {
    this.isConfigured = true;
    window.location.reload(); // Reload to reinitialize MSAL with new clientId
  }
}
