export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  popular: boolean;
  status: 'Active' | 'Inactive';
}

export type FAQ = FaqItem;

