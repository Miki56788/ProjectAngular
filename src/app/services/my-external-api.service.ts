import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MyExternalItem {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  raw?: any;
}

@Injectable({
  providedIn: 'root'
})
export class MyExternalApiService {
  // Using iTunes Search API (no auth required) to keep this personal feature isolated.
  private readonly baseUrl = 'https://itunes.apple.com';

  constructor(private http: HttpClient) {}

  getList(term: string = 'pop'): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/search`, {
      params: { media: 'music', term }
    });
  }

  getDetails(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/lookup`, {
      params: { id }
    });
  }
}
