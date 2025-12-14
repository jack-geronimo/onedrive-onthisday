import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MsalService } from '@azure/msal-angular';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-card class="header-card">
      <mat-card-header>
        <mat-card-title>
          <h1>📅 OneDrive "An diesem Tag"</h1>
        </mat-card-title>
        <mat-card-subtitle>
          Finde Fotos vom gleichen Datum über alle Jahre hinweg
        </mat-card-subtitle>
      </mat-card-header>

      <mat-card-content class="text-center">
        <p style="margin: 32px 0; color: #666; font-size: 16px;">
          Melde dich mit deinem Microsoft-Konto an, um auf deine OneDrive-Fotos zuzugreifen.
        </p>

        <button mat-raised-button color="primary" (click)="login()" style="font-size: 18px; padding: 16px 32px;">
          <mat-icon>login</mat-icon>
          Mit Microsoft anmelden
        </button>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .header-card {
      text-align: center;
    }

    h1 {
      font-size: 36px;
      color: #333;
      margin-bottom: 8px;
    }

    mat-card-subtitle {
      font-size: 16px;
      color: #666;
    }

    button {
      gap: 8px;
    }
  `]
})
export class LoginComponent {
  constructor(private authService: MsalService) { }

  login() {
    this.authService.loginRedirect({
      scopes: environment.apiConfig.scopes
    });
  }
}
