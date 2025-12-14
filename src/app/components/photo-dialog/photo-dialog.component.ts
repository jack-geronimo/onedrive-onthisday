import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Photo } from '../../services/onedrive.service';

@Component({
  selector: 'app-photo-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="dialog-header">
      <h2>{{ data.name }}</h2>
      <button mat-icon-button (click)="close()">
        <mat-icon>close</mat-icon>
      </button>
    </div>

    <div class="dialog-content">
      <img [src]="data.downloadUrl" [alt]="data.name">
    </div>

    <div class="dialog-footer">
      <div class="photo-info">
        <div><strong>Aufnahmedatum:</strong> {{ data.takenDateTime | date:'dd.MM.yyyy HH:mm:ss' }}</div>
        <div *ngIf="data.cameraMake"><strong>Kamera:</strong> {{ data.cameraMake }} {{ data.cameraModel }}</div>
        <div *ngIf="data.width"><strong>Auflösung:</strong> {{ data.width }} × {{ data.height }}</div>
      </div>
      <button mat-raised-button color="primary" (click)="download()">
        <mat-icon>download</mat-icon>
        Herunterladen
      </button>
    </div>
  `,
  styles: [`
    .dialog-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 24px;
      border-bottom: 1px solid #e0e0e0;
    }

    .dialog-header h2 {
      margin: 0;
      font-size: 18px;
      color: #333;
    }

    .dialog-content {
      padding: 24px;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #000;
    }

    .dialog-content img {
      max-width: 100%;
      max-height: 70vh;
      object-fit: contain;
    }

    .dialog-footer {
      padding: 16px 24px;
      border-top: 1px solid #e0e0e0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .photo-info {
      font-size: 14px;
      color: #666;
    }

    .photo-info div {
      margin-bottom: 4px;
    }

    button {
      gap: 8px;
    }
  `]
})
export class PhotoDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Photo,
    private dialogRef: MatDialogRef<PhotoDialogComponent>
  ) { }

  close() {
    this.dialogRef.close();
  }

  download() {
    if (this.data.downloadUrl) {
      window.open(this.data.downloadUrl, '_blank');
    }
  }
}
