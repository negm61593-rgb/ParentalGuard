import { Message, Call, LocationPoint, AppUsage, KeyLog, MediaItem } from './types';

export const MOCK_MESSAGES: Message[] = [
  { id: '1', sender: 'Alex', content: 'Hey, are we still meeting at the park?', timestamp: '10:45 AM', type: 'incoming' },
  { id: '2', sender: 'Me', content: 'Yeah, I will be there in 10 mins.', timestamp: '10:46 AM', type: 'outgoing' },
  { id: '3', sender: 'Sarah', content: 'Did you finish the homework?', timestamp: '09:12 AM', type: 'incoming' },
  { id: '4', sender: 'Alex', content: 'Cool, see ya.', timestamp: '10:47 AM', type: 'incoming' },
  { id: '5', sender: 'Mom', content: 'Don\'t forget to buy milk on your way home.', timestamp: 'Yesterday', type: 'incoming' },
];

export const MOCK_CALLS: Call[] = [
  { id: '1', contact: 'Alex', duration: '5m 12s', timestamp: '11:02 AM', type: 'incoming' },
  { id: '2', contact: 'Unknown (054-***-****)', duration: '0s', timestamp: '10:15 AM', type: 'missed' },
  { id: '3', contact: 'Sarah', duration: '12m 45s', timestamp: '08:30 AM', type: 'outgoing' },
  { id: '4', contact: 'Mom', duration: '2m 10s', timestamp: 'Yesterday', type: 'incoming' },
];

export const MOCK_LOCATIONS: LocationPoint[] = [
  { lat: 40.7128, lng: -74.0060, address: 'Central Park West, NY', timestamp: 'Now' },
  { lat: 40.7580, lng: -73.9855, address: 'Times Square, NY', timestamp: '20 mins ago' },
  { lat: 40.7484, lng: -73.9857, address: 'Empire State Building, NY', timestamp: '1 hour ago' },
];

export const MOCK_APP_USAGE: AppUsage[] = [
  { name: 'Instagram', time: 120, color: '#E1306C' },
  { name: 'TikTok', time: 180, color: '#000000' },
  { name: 'WhatsApp', time: 90, color: '#25D366' },
  { name: 'YouTube', time: 60, color: '#FF0000' },
  { name: 'Snapchat', time: 45, color: '#FFFC00' },
];

export const MOCK_KEYLOGS: KeyLog[] = [
  { id: '1', app: 'Google Search', content: 'how to bypass parental controls', timestamp: '11:45 AM' },
  { id: '2', app: 'WhatsApp', content: 'I will be there in 5 mins', timestamp: '11:30 AM' },
  { id: '3', app: 'Instagram', content: 'nice photo!', timestamp: '10:15 AM' },
  { id: '4', app: 'Notes', content: 'My secret password is: 123456', timestamp: 'Yesterday' },
];

export const MOCK_MEDIA: MediaItem[] = [
  { id: '1', url: 'https://picsum.photos/seed/child1/400/400', type: 'image', timestamp: '10:00 AM' },
  { id: '2', url: 'https://picsum.photos/seed/child2/400/400', type: 'image', timestamp: '09:30 AM' },
  { id: '3', url: 'https://picsum.photos/seed/child3/400/400', type: 'image', timestamp: 'Yesterday' },
  { id: '4', url: 'https://picsum.photos/seed/child4/400/400', type: 'image', timestamp: 'Yesterday' },
];
