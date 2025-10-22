export type TagVolume = 'مرتفع' | 'متوسط' | 'منخفض';

export interface TagWithVolume {
  tag: string;
  volume: TagVolume;
}

export interface YouTubeContent {
  titles: string[];
  description: string;
  thumbnailImageUrl: string;
  thumbnailPrompt: string;
  tags: TagWithVolume[];
  adCopy: string;
  hashtags: string[];
}

export type AspectRatio = '16:9' | '9:16' | '4:3' | '1:1';