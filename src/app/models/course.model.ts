export interface CourseVideo {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
  completed: boolean;
}

export interface CourseMaterial {
  id: string;
  title: string;
  type: 'pdf' | 'document' | 'link';
  url: string;
  description?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail: string;
  category: string;
  videos: CourseVideo[];
  materials: CourseMaterial[];
  progress: number; // 0-100
  enrolledAt: Date;
}
