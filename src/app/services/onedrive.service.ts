import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Photo {
  id: string;
  name: string;
  takenDateTime: string;
  year: number;
  thumbnailUrl?: string;
  downloadUrl?: string;
  cameraMake?: string;
  cameraModel?: string;
  width?: number;
  height?: number;
}

export interface PhotosByYear {
  [year: number]: Photo[];
}

@Injectable({
  providedIn: 'root'
})
export class OneDriveService {
  private graphApiUrl = environment.apiConfig.uri;

  constructor(private http: HttpClient) { }

  searchPhotosByDate(accessToken: string, monthDay: string): Observable<{ photosByYear: PhotosByYear, sortedYears: number[], total: number }> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${accessToken}`
    });

    // Search for image files
    return this.http.get<any>(
      `${this.graphApiUrl}/me/drive/root/search(q='.jpg OR .jpeg OR .png')?$top=1000&$select=id,name,photo,file,createdDateTime,lastModifiedDateTime,image,@microsoft.graph.downloadUrl`,
      { headers }
    ).pipe(
      map(response => {
        const [targetMonth, targetDay] = monthDay.split('-').map(Number);
        
        // Filter and transform photos
        const filteredPhotos: Photo[] = response.value
          .filter((item: any) => {
            if (!item.photo || !item.photo.takenDateTime) return false;
            
            const takenDate = new Date(item.photo.takenDateTime);
            const itemMonth = takenDate.getMonth() + 1;
            const itemDay = takenDate.getDate();
            
            return itemMonth === targetMonth && itemDay === targetDay;
          })
          .map((item: any) => ({
            id: item.id,
            name: item.name,
            takenDateTime: item.photo.takenDateTime,
            year: new Date(item.photo.takenDateTime).getFullYear(),
            downloadUrl: item['@microsoft.graph.downloadUrl'],
            cameraMake: item.photo.cameraMake,
            cameraModel: item.photo.cameraModel,
            width: item.image?.width,
            height: item.image?.height
          }));

        // Group by year
        const photosByYear: PhotosByYear = {};
        filteredPhotos.forEach(photo => {
          if (!photosByYear[photo.year]) {
            photosByYear[photo.year] = [];
          }
          photosByYear[photo.year].push(photo);
        });

        // Sort years descending
        const sortedYears = Object.keys(photosByYear)
          .map(Number)
          .sort((a, b) => b - a);

        return {
          photosByYear,
          sortedYears,
          total: filteredPhotos.length
        };
      })
    );
  }

  getThumbnailUrl(accessToken: string, itemId: string, size: string = 'large'): Observable<string> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${accessToken}`
    });

    return this.http.get<any>(
      `${this.graphApiUrl}/me/drive/items/${itemId}/thumbnails/0/${size}`,
      { headers }
    ).pipe(
      map(response => response.url)
    );
  }
}
