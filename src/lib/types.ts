export type User = {
  uid: string;
  email?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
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
