import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MsalService } from '@azure/msal-angular';
import { OneDriveService, Photo, PhotosByYear } from '../../services/onedrive.service';
import { environment } from '../../../environments/environment';
import { PhotoDialogComponent } from '../photo-dialog/photo-dialog.component';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatDialogModule
  ],
  template: `
    <mat-card class="header-card">
      <mat-card-header>
        <mat-card-title>
          <h1>📅 OneDrive "An diesem Tag"</h1>
        </mat-card-title>
      </mat-card-header>

      <mat-card-content>
        <div *ngIf="userName" class="user-info">
          ✓ Angemeldet als: {{ userName }}
        </div>

        <div class="controls">
          <mat-form-field appearance="outline">
            <mat-label>Datum wählen</mat-label>
            <input matInput type="date" [(ngModel)]="selectedDate">
          </mat-form-field>

          <button mat-raised-button color="primary" (click)="searchPhotos()" [disabled]="loading || !selectedDate">
            <mat-icon>search</mat-icon>
            Fotos suchen
          </button>

          <button mat-raised-button color="warn" (click)="logout()">
            <mat-icon>logout</mat-icon>
            Abmelden
          </button>
        </div>
      </mat-card-content>
    </mat-card>

    <div *ngIf="loading" class="loading-container">
      <mat-spinner></mat-spinner>
      <p style="margin-top: 20px; color: white; font-size: 18px;">Suche nach Fotos...</p>
    </div>

    <div *ngIf="!loading && searched && totalPhotos === 0" class="no-results">
      <mat-card>
        <mat-card-content class="text-center">
          <mat-icon style="font-size: 64px; width: 64px; height: 64px; color: #999;">photo_library</mat-icon>
          <h3>Keine Fotos gefunden</h3>
          <p>Es wurden keine Fotos für den {{ selectedDate | date:'dd. MMMM':'':'de' }} in vergangenen Jahren gefunden.</p>
        </mat-card-content>
      </mat-card>
    </div>

    <div *ngIf="!loading && totalPhotos > 0">
      <div *ngFor="let year of sortedYears" class="year-section">
        <h2 class="year-header">{{ year }} ({{ photosByYear[year].length }} Foto{{ photosByYear[year].length !== 1 ? 's' : '' }})</h2>
        
        <div class="photo-grid">
          <mat-card *ngFor="let photo of photosByYear[year]" class="photo-card" (click)="openPhoto(photo)">
            <img [src]="photo.downloadUrl" [alt]="photo.name" loading="lazy">
            <mat-card-content>
              <div class="photo-date">{{ photo.takenDateTime | date:'dd.MM.yyyy HH:mm' }}</div>
              <div class="photo-details" *ngIf="photo.cameraMake">
                {{ photo.cameraMake }} {{ photo.cameraModel }}
              </div>
              <div class="photo-details" *ngIf="photo.width && photo.height">
                {{ photo.width }} × {{ photo.height }}
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header-card {
      margin-bottom: 20px;
    }

    h1 {
      font-size: 32px;
      color: #333;
    }

    .user-info {
      background: #e7ffe7;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 20px;
      border-left: 4px solid #28a745;
    }

    .controls {
      display: flex;
      gap: 16px;
      align-items: center;
      flex-wrap: wrap;
    }

    .loading-container {
      text-align: center;
      padding: 60px 20px;
    }

    .no-results {
      padding: 20px;
    }

    .year-section {
      margin-bottom: 40px;
    }

    .year-header {
      color: white;
      font-size: 28px;
      font-weight: 500;
      margin-bottom: 16px;
      padding: 0 20px;
    }

    .photo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      padding: 0 20px;
    }

    .photo-card {
      cursor: pointer;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .photo-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }

    .photo-card img {
      width: 100%;
      height: 250px;
      object-fit: cover;
    }

    .photo-date {
      font-weight: 600;
      color: #667eea;
      margin-bottom: 4px;
    }

    .photo-details {
      font-size: 14px;
      color: #666;
    }

    button {
      gap: 8px;
    }
  `]
})
export class GalleryComponent implements OnInit {
  selectedDate: string = '';
  loading = false;
  searched = false;
  photosByYear: PhotosByYear = {};
  sortedYears: number[] = [];
  totalPhotos = 0;
  userName = '';

  constructor(
    private authService: MsalService,
    private oneDriveService: OneDriveService,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    // Set today's date
    const today = new Date();
    this.selectedDate = today.toISOString().split('T')[0];

    // Get user info
    const accounts = this.authService.instance.getAllAccounts();
    if (accounts.length > 0) {
      this.userName = accounts[0].username;
    }
  }

  async searchPhotos() {
    if (!this.selectedDate) {
      return;
    }

    this.loading = true;
    this.searched = false;

    try {
      const accessToken = await this.getAccessToken();
      const [year, month, day] = this.selectedDate.split('-');
      const monthDay = `${month}-${day}`;

      this.oneDriveService.searchPhotosByDate(accessToken, monthDay).subscribe({
        next: (result) => {
          this.photosByYear = result.photosByYear;
          this.sortedYears = result.sortedYears;
          this.totalPhotos = result.total;
          this.searched = true;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error searching photos:', error);
          alert('Fehler beim Laden der Fotos: ' + error.message);
          this.loading = false;
          this.searched = true;
        }
      });
    } catch (error: any) {
      console.error('Error getting access token:', error);
      alert('Fehler bei der Authentifizierung: ' + error.message);
      this.loading = false;
    }
  }

  private async getAccessToken(): Promise<string> {
    const accounts = this.authService.instance.getAllAccounts();
    if (accounts.length === 0) {
      throw new Error('No accounts found');
    }

    const request = {
      scopes: environment.apiConfig.scopes,
      account: accounts[0]
    };

    try {
      const response = await this.authService.instance.acquireTokenSilent(request);
      return response.accessToken;
    } catch (error) {
      // If silent token acquisition fails, redirect to login
      await this.authService.instance.acquireTokenRedirect(request);
      throw error;
    }
  }

  logout() {
    this.authService.logoutRedirect();
  }

  openPhoto(photo: Photo) {
    this.dialog.open(PhotoDialogComponent, {
      data: photo,
      maxWidth: '95vw',
      maxHeight: '95vh',
      panelClass: 'photo-dialog'
    });
  }
}
