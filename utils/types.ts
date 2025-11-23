export interface Post {
  id: string;
  title: string;
  thumbnail?: string;
  category: string;
  author: string;
  views: number;
  likes: number;
  comments: number;
  createdAt: string;
  isHot?: boolean;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface Comment {
  id: string;
  user: string;
  content: string;
  likes: number;
}