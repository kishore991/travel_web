export interface ArticleAuthor {
  name: string;
  role: string;
  avatar: string;
}

export interface TravelArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  author: ArticleAuthor;
  coverImage: string;
  readTime: string;
  publishedAt: string;
  tags: string[];
  featured: boolean;
  status: 'Published' | 'Draft';
}

