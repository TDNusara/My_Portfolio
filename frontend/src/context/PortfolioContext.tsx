import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Profile,
  Project,
  Skill,
  Experience,
  Education,
  Certification,
  Achievement,
} from '../types/portfolio';
import { PortfolioAPI } from '../services/api';

// Initial fallback state matching Nusara Nuwanupul's exact details from prompt
const initialProfile: Profile = {
  id: '1',
  fullName: 'Nusara Nuwanupul',
  brandName: 'NSR',
  headline: 'Computer Science Undergraduate & Full-Stack Developer',
  shortBio:
    'Passionate Computer Science undergraduate at Uva Wellassa University with a strong foundation in modern full-stack engineering, scalable architecture, and problem-solving. Karate practitioner and avid traveler bringing disciplined focus and resilience to software development.',
  fullBio:
    'I am Nusara Nuwanupul, a dedicated Computer Science undergraduate based in Matara, Sri Lanka, pursuing my BSc in Computer Science and Technology at Uva Wellassa University (Expected 2027).\n\nMy journey in technology revolves around architecting robust web applications, crafting intuitive user experiences, and exploring modern backend distributed systems. Alongside engineering, my background as a Karate player instills immense discipline, consistency, and a growth mindset in everything I build.',
  location: 'Matara, Sri Lanka',
  email: 'nusaranuwanupul@gmail.com',
  phone: null,
  avatarUrl: null,
  resumeUrl: null,
  githubUrl: 'https://github.com/nusaranuwanupul',
  linkedinUrl: 'https://linkedin.com/in/nusaranuwanupul',
  twitterUrl: null,
  openForWork: true,
};

const initialSkills: Skill[] = [
  { id: '1', name: 'React', category: 'Frontend', proficiency: 90, icon: 'React', isFeatured: true, displayOrder: 1 },
  { id: '2', name: 'TypeScript', category: 'Frontend', proficiency: 85, icon: 'TypeScript', isFeatured: true, displayOrder: 2 },
  { id: '3', name: 'JavaScript', category: 'Frontend', proficiency: 92, icon: 'JavaScript', isFeatured: true, displayOrder: 3 },
  { id: '4', name: 'Tailwind CSS', category: 'Frontend', proficiency: 92, icon: 'Tailwind', isFeatured: true, displayOrder: 4 },
  { id: '5', name: 'HTML5', category: 'Frontend', proficiency: 95, icon: 'HTML5', isFeatured: false, displayOrder: 5 },
  { id: '6', name: 'CSS3', category: 'Frontend', proficiency: 90, icon: 'CSS3', isFeatured: false, displayOrder: 6 },
  { id: '7', name: 'Node.js', category: 'Backend', proficiency: 88, icon: 'NodeJS', isFeatured: true, displayOrder: 7 },
  { id: '8', name: 'Express.js', category: 'Backend', proficiency: 88, icon: 'Express', isFeatured: true, displayOrder: 8 },
  { id: '9', name: 'Java', category: 'Backend', proficiency: 82, icon: 'Java', isFeatured: true, displayOrder: 9 },
  { id: '10', name: 'Python', category: 'Backend', proficiency: 80, icon: 'Python', isFeatured: true, displayOrder: 10 },
  { id: '11', name: 'PHP', category: 'Backend', proficiency: 75, icon: 'PHP', isFeatured: false, displayOrder: 11 },
  { id: '12', name: 'PostgreSQL', category: 'Databases', proficiency: 85, icon: 'PostgreSQL', isFeatured: true, displayOrder: 12 },
  { id: '13', name: 'MongoDB', category: 'Databases', proficiency: 84, icon: 'MongoDB', isFeatured: true, displayOrder: 13 },
  { id: '14', name: 'MySQL', category: 'Databases', proficiency: 85, icon: 'MySQL', isFeatured: false, displayOrder: 14 },
  { id: '15', name: 'REST API', category: 'DevOps & Cloud', proficiency: 92, icon: 'Api', isFeatured: true, displayOrder: 15 },
  { id: '16', name: 'Git', category: 'Tools', proficiency: 90, icon: 'Git', isFeatured: true, displayOrder: 16 },
  { id: '17', name: 'GitHub', category: 'Tools', proficiency: 92, icon: 'GitHub', isFeatured: true, displayOrder: 17 },
  { id: '18', name: 'Docker', category: 'DevOps & Cloud', proficiency: 75, icon: 'Docker', isFeatured: false, displayOrder: 18 },
  { id: '19', name: 'AWS', category: 'DevOps & Cloud', proficiency: 70, icon: 'AWS', isFeatured: false, displayOrder: 19 },
  { id: '20', name: 'Firebase', category: 'DevOps & Cloud', proficiency: 78, icon: 'Firebase', isFeatured: false, displayOrder: 20 },
  { id: '21', name: 'Problem Solving', category: 'Soft Skills', proficiency: 95, icon: 'Brain', isFeatured: true, displayOrder: 21 },
  { id: '22', name: 'Teamwork', category: 'Soft Skills', proficiency: 95, icon: 'Users', isFeatured: true, displayOrder: 22 },
  { id: '23', name: 'Leadership', category: 'Soft Skills', proficiency: 90, icon: 'Shield', isFeatured: false, displayOrder: 23 },
  { id: '24', name: 'Quick Learning', category: 'Soft Skills', proficiency: 95, icon: 'Zap', isFeatured: true, displayOrder: 24 },
  { id: '25', name: 'Time Management', category: 'Soft Skills', proficiency: 90, icon: 'Clock', isFeatured: false, displayOrder: 25 },
  { id: '26', name: 'Creativity', category: 'Soft Skills', proficiency: 88, icon: 'Sparkles', isFeatured: false, displayOrder: 26 },
  { id: '27', name: 'Adaptability', category: 'Soft Skills', proficiency: 92, icon: 'Shuffle', isFeatured: false, displayOrder: 27 },
];

const initialEducation: Education[] = [
  {
    id: '1',
    institution: 'Uva Wellassa University',
    degree: 'BSc in Computer Science and Technology',
    fieldOfStudy: 'Computer Science & Technology',
    startDate: '2023-01-01',
    expectedGraduation: '2027',
    location: 'Badulla, Sri Lanka',
    description:
      'Pursuing degree coursework in Software Engineering, Object-Oriented Programming (Java/C++), Data Structures & Algorithms, Operating Systems, Database Systems, and Web Application Architectures.',
    displayOrder: 1,
  },
];

const initialAchievements: Achievement[] = [
  {
    id: '1',
    title: 'Karate Practitioner & Tournament Competitor',
    category: 'Karate',
    dateAchieved: '2023-08-15',
    description:
      'Dedicated martial artist competing in regional karate tournaments. Cultivating strategic resilience, mental fortitude, and agility.',
    displayOrder: 1,
  },
  {
    id: '2',
    title: 'Competitive University Admission - Uva Wellassa University',
    category: 'Academic',
    dateAchieved: '2023-01-10',
    description:
      'Selected for the BSc in Computer Science and Technology program via national competitive higher education examinations.',
    displayOrder: 2,
  },
];

const initialProjects: Project[] = [
  {
    id: '1',
    title: 'Full-Stack Portfolio & Secure Admin CMS',
    slug: 'fullstack-portfolio-admin-cms',
    shortDesc: 'A dynamic, database-driven developer portfolio platform with a dedicated, role-guarded Admin Management Panel.',
    fullDesc:
      'Engineered an enterprise-grade portfolio and dynamic content management system. Features clean REST architecture with Express, TypeScript, Prisma ORM, and PostgreSQL. Equipped with JWT authentication, role guards, automated rate-limiting, and an interactive React frontend supporting dark/light mode.',
    category: 'Full-Stack',
    projectRole: 'Lead Full-Stack Developer',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    githubUrl: 'https://github.com/nusaranuwanupul/portfolio',
    liveDemoUrl: 'https://nusara.dev',
    startDate: '2024-01-01',
    endDate: '2024-03-01',
    isFeatured: true,
    status: 'Completed',
    displayOrder: 1,
    technologies: [
      { id: '1', name: 'React', projectId: '1' },
      { id: '2', name: 'TypeScript', projectId: '1' },
      { id: '3', name: 'Node.js', projectId: '1' },
      { id: '4', name: 'Express.js', projectId: '1' },
      { id: '5', name: 'PostgreSQL', projectId: '1' },
      { id: '6', name: 'Prisma', projectId: '1' },
      { id: '7', name: 'Tailwind CSS', projectId: '1' },
    ],
    features: [
      { id: '1', title: 'Dynamic Database Content', description: 'Zero hardcoded entries; all updates reflect via PostgreSQL and REST APIs.', projectId: '1' },
      { id: '2', title: 'Protected Admin CMS', description: 'Complete role-guarded CRUD interface with JWT tokens.', projectId: '1' },
      { id: '3', title: 'Responsive NSR Brand Theme', description: 'Dark & light themes with sleek cyber-developer styling.', projectId: '1' },
    ],
    createdAt: new Date().toISOString(),
  },
];

interface PortfolioContextType {
  profile: Profile | null;
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
  educations: Education[];
  certifications: Certification[];
  achievements: Achievement[];
  loading: boolean;
  refreshData: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextType>({
  profile: initialProfile,
  projects: initialProjects,
  skills: initialSkills,
  experiences: [],
  educations: initialEducation,
  certifications: [],
  achievements: initialAchievements,
  loading: false,
  refreshData: async () => {},
});

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<Profile | null>(initialProfile);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [educations, setEducations] = useState<Education[]>(initialEducation);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [loading, setLoading] = useState(true);

  const refreshData = async () => {
    try {
      const [
        profileData,
        projectsData,
        skillsData,
        experiencesData,
        educationsData,
        certificationsData,
        achievementsData,
      ] = await Promise.allSettled([
        PortfolioAPI.getProfile(),
        PortfolioAPI.getProjects(),
        PortfolioAPI.getSkills(),
        PortfolioAPI.getExperience(),
        PortfolioAPI.getEducation(),
        PortfolioAPI.getCertifications(),
        PortfolioAPI.getAchievements(),
      ]);

      if (profileData.status === 'fulfilled' && profileData.value) setProfile(profileData.value);
      if (projectsData.status === 'fulfilled' && projectsData.value?.length > 0) setProjects(projectsData.value);
      if (skillsData.status === 'fulfilled' && skillsData.value?.length > 0) setSkills(skillsData.value);
      if (experiencesData.status === 'fulfilled' && experiencesData.value) setExperiences(experiencesData.value);
      if (educationsData.status === 'fulfilled' && educationsData.value?.length > 0) setEducations(educationsData.value);
      if (certificationsData.status === 'fulfilled' && certificationsData.value) setCertifications(certificationsData.value);
      if (achievementsData.status === 'fulfilled' && achievementsData.value?.length > 0) setAchievements(achievementsData.value);
    } catch (e) {
      console.log('Running with initialized portfolio state.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        projects,
        skills,
        experiences,
        educations,
        certifications,
        achievements,
        loading,
        refreshData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
