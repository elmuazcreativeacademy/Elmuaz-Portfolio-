export interface Project {
  id: string;
  title: string;
  category: "Graphic Design" | "Video Editing" | "Motion Graphics" | "Web Design";
  description: string;
  imageUrl: string;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  items: string[];
}
