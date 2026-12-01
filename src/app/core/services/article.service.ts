import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TravelArticle } from '../models/article.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/articles`;

  getArticles(): Observable<TravelArticle[]> {
    return this.http.get<TravelArticle[]>(this.apiUrl).pipe(
      map(articles =>
        articles
          .filter(a => a.status === 'Published')
          .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      )
    );
  }

  getFeaturedArticles(): Observable<TravelArticle[]> {
    return this.getArticles().pipe(
      map(articles => articles.filter(a => a.featured))
    );
  }

  getArticleById(id: string): Observable<TravelArticle> {
    return this.http.get<TravelArticle>(`${this.apiUrl}/${id}`);
  }

  getArticleBySlug(slug: string): Observable<TravelArticle | undefined> {
    return this.http.get<TravelArticle[]>(`${this.apiUrl}?slug=${slug}`).pipe(
      map(res => res && res.length > 0 ? res[0] : undefined)
    );
  }
}

