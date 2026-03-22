export interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  type: 'incoming' | 'outgoing';
}

export interface Call {
  id: string;
  contact: string;
  duration: string;
  timestamp: string;
  type: 'incoming' | 'outgoing' | 'missed';
}

export interface LocationPoint {
  lat: number;
  lng: number;
  address: string;
  timestamp: string;
}

export interface AppUsage {
  name: string;
  time: number; // in minutes
  color: string;
}

export interface KeyLog {
  id: string;
  app: string;
  content: string;
  timestamp: string;
}

export interface MediaItem {
  id: string;
  url: string;
  type: 'image' | 'video';
  timestamp: string;
}
