import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Translation {
  id?: number;
  textEnglish: string;
  textFrench?: string;
  textSpanish?: string;
  context?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TranslationService {

  private apiUrl = 'http://localhost:8080/api/v1/translations';

  constructor(private http: HttpClient) {}

  getAllTranslations(): Observable<Translation[]> {
    return this.http.get<Translation[]>(this.apiUrl);
  }

  saveTranslation(translation: Translation): Observable<Translation> {
    return this.http.post<Translation>(this.apiUrl, translation);
  }

  updateTranslation(id: number, translation: Translation): Observable<Translation> {
    return this.http.put<Translation>(`${this.apiUrl}/${id}`, translation);
  }

  deleteTranslation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
