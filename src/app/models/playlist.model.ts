export interface Playlist {
  id?: string;
  userId: string;
  name: string;
  description?: string;
  isPublic: boolean;
  trackIds: string[];
} 