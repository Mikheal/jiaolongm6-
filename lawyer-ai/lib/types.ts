export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  domain?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  domain: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LegalDomain {
  id: string;
  name: string;
  description: string;
}
