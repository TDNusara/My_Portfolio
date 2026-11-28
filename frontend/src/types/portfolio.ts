export interface Profile {
  id: string;
  fullName: string;
  brandName: string;
  headline: string;
  shortBio: string;
  fullBio: string;
  location: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  resumeUrl?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  twitterUrl?: string | null;
  openForWork: boolean;
}

export interface ProjectTechnology {
  id: string;
  name: string;
  projectId: string;
}

export interface ProjectFeature {
  id: string;
  title: string;
  description?: string | null;
  projectId: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  category: string;
  projectRole: string;
  imageUrl?: string | null;
  githubUrl?: string | null;
  liveDemoUrl?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  isFeatured: boolean;
  status: 'Completed' | 'In Progress' | 'Planned' | string;
  displayOrder: number;
  technologies: ProjectTechnology[];
  features: ProjectFeature[];
  createdAt: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Databases' | 'DevOps & Cloud' | 'Tools' | 'Soft Skills' | string;
  proficiency: number;
  icon?: string | null;
  isFeatured: boolean;
  displayOrder: number;
}

export interface Experience {
  id: string;
  organization: string;
  position: string;
  location?: string | null;
  employmentType: string;
  description: string;
  responsibilities?: string | null;
  logoUrl?: string | null;
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  displayOrder: number;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  grade?: string | null;
  startDate: string;
  endDate?: string | null;
  expectedGraduation?: string | null;
  description?: string | null;
  location?: string | null;
  displayOrder: number;
}

export interface Certification {
  id: string;
  name: string;
  issuingOrg: string;
  issueDate: string;
  expiryDate?: string | null;
  credentialId?: string | null;
  credentialUrl?: string | null;
  certificateUrl?: string | null;
  displayOrder: number;
}

export interface Achievement {
  id: string;
  title: string;
  category: string;
  dateAchieved: string;
  description: string;
  evidenceUrl?: string | null;
  displayOrder: number;
}

export interface ContactMessagePayload {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
}
