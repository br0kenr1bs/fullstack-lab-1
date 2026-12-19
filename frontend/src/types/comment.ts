export type Sentiment = 'positive' | 'negative';

export interface CommentRecord {
  id: string;
  text: string;
  sentiment: Sentiment;
  confidence: number;
  createdAt: string;
}