export type User = {
  id: string;
  role: 'standard' | 'admin';
};

export type Comment = {
  id: string;
  photoId: string;
  uploaderId: string;
  text: string;
  createdAt: string;
};

export type Photo = {
  id: string;
  url: string;
  description: string;
  uploaderId: string;
  tags: string[];
  createdAt: string;
};

export type PhotoWithComments = Photo & {
  comments: Comment[];
};
