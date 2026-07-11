export interface Wish {
  id: string;
  name: string;
  relation: string;
  message: string;
  date: string;
  likes: number;
  timestamp: number;
}

export interface RSVPData {
  name: string;
  phone: string;
  guests: number;
  attending: boolean;
  message: string;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: "award" | "degree" | "leadership";
}

export interface Photo {
  id: string;
  url: string;
  caption: string;
}

export interface MemoryPage {
  id: string;
  title: string;
  text: string;
  image: string;
  quote: string;
}
