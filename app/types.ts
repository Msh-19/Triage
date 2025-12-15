export type UrgencyLevel = 'low' | 'medium' | 'high' | 'critical';
export type Category = 'billing' | 'bug' | 'account' | 'feature_request' | 'general';
export type Sentiment = 'positive' | 'neutral' | 'negative';

export interface TriageRequest {
  productName?: string;
  channel?: string;
  message: string;
}

export interface TriageResponse {
  urgency: UrgencyLevel;
  category: Category;
  sentiment: Sentiment;
  suggested_response: string;
  internal_notes: string;
}

export interface ApiError {
  error: string;
  details?: any;
}
