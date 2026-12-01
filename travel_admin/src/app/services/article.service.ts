import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TravelArticle } from '../models/article.model';
import { API_URL } from '../core/constants/api-url.const';
import { ensureSlug } from '../core/utils';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.articles;

  getArticles(): Observable<TravelArticle[]> {
    return this.http.get<TravelArticle[]>(this.apiUrl).pipe(
      map(articles => articles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()))
    );
  }

  getArticleById(id: string): Observable<TravelArticle> {
    return this.http.get<TravelArticle>(`${this.apiUrl}/${id}`);
  }

  createArticle(article: Omit<TravelArticle, 'id'>): Observable<TravelArticle> {
    const slug = ensureSlug(article.slug, article.title);
    const newArticle: TravelArticle = {
      ...article,
      id: `guide-${Date.now()}`,
      slug,
      publishedAt: article.publishedAt || new Date().toISOString().split('T')[0]
    };
    return this.http.post<TravelArticle>(this.apiUrl, newArticle);
  }

  updateArticle(id: string, updates: Partial<TravelArticle>): Observable<TravelArticle> {
    return this.http.patch<TravelArticle>(`${this.apiUrl}/${id}`, updates);
  }

  deleteArticle(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => true)
    );
  }
}

