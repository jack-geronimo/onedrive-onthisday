import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-setup',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule
  ],
  template: `
    <mat-card class="setup-card">
      <mat-card-header>
        <mat-card-title>
          <h2>⚙️ Setup erforderlich</h2>
        </mat-card-title>
      </mat-card-header>
      
      <mat-card-content>
        <p>Um diese App zu nutzen, musst du eine Azure App Registration erstellen:</p>
        
        <ol>
          <li>Gehe zu <a href="https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade" target="_blank">Azure Portal - App Registrations</a></li>
          <li>Klicke auf "New registration"</li>
          <li>Name: <code>OneDrive On This Day</code></li>
          <li>Supported account types: <code>Personal Microsoft accounts only</code></li>
          <li>Redirect URI: <code>Single-page application (SPA)</code> → <code>{{ redirectUri }}</code></li>
          <li>Kopiere die <strong>Application (client) ID</strong></li>
          <li>Füge sie unten ein und klicke auf "App konfigurieren"</li>
        </ol>

        <div class="setup-input-group">
          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Application (client) ID</mat-label>
            <input matInput [(ngModel)]="clientId" placeholder="z.B. 12345678-1234-1234-1234-123456789012">
          </mat-form-field>
          
          <button mat-raised-button color="primary" (click)="saveClientId()" [disabled]="!clientId">
            App konfigurieren
          </button>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .setup-card {
      background: #fff3cd;
      border: 2px solid #ffc107;
      margin: 20px;
    }

    h2 {
      color: #856404;
    }

    ol {
      color: #856404;
      line-height: 2;
      margin: 20px 0;
    }

    code {
      background: #f8f9fa;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
    }

    a {
      color: #667eea;
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }

    .setup-input-group {
      margin-top: 24px;
      display: flex;
      gap: 16px;
      align-items: flex-start;
    }

    button {
      margin-top: 4px;
    }
  `]
})
export class SetupComponent {
  @Output() configured = new EventEmitter<void>();
  
  clientId = '';
  redirectUri = window.location.origin;

  saveClientId() {
    if (!this.clientId.trim()) {
      alert('Bitte gib eine Client ID ein!');
      return;
    }

    localStorage.setItem('onedrive_client_id', this.clientId.trim());
    this.configured.emit();
  }
}
