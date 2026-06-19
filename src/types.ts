export interface BookChapter {
  chapterTitle: string;
  paragraphs: string[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  description: string;
  rating: number;
  coverGradient: string;
  pages: number;
  readingTime: number; // Estimated reading time in minutes
  language: string;
  difficulty: "Boshlang'ich" | "O'rta" | "Murakkab";
  chapters: BookChapter[];
}

export interface LibraryState {
  bookId: string;
  isFavorite: boolean;
  isDownloaded: boolean;
  isStarted: boolean;
  isFinished: boolean;
  currentPage: number;
  dateAdded: string;
  lastReadDate?: string;
  notes?: UserNote[];
}

export interface UserNote {
  id: string;
  chapterIndex: number;
  paragraphIndex: number;
  text: string;
  selectedText: string;
  color: string;
  date: string;
}

export interface UserGoal {
  month: string; // e.g. "2026-06"
  targetBooks: number;
}

export interface ReadingSession {
  date: string; // "YYYY-MM-DD"
  minutesRead: number;
  pagesRead: number;
}

export interface ForumPostReply {
  id: string;
  username: string;
  userAvatar: string;
  text: string;
  date: string;
}

export interface ForumPost {
  id: string;
  bookId: string; // book's ID or "general"
  username: string;
  userAvatar: string;
  text: string;
  date: string;
  likes: number;
  likedBy: string[]; // usernames of people who liked
  replies: ForumPostReply[];
}
