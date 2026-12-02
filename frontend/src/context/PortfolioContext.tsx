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
  headline: 'Full-Stack Developer & Software Engineer | CS Undergraduate',
  shortBio:
    'Computer Science and Technology undergraduate at Uva Wellassa University seeking Full-Stack Developer and Software Engineering roles. Experienced in building practical, user-focused web applications, REST APIs, and database-driven systems using React, Next.js, TypeScript, Node.js, Java, and Python.',
  fullBio:
    'I’m a Computer Science and Technology undergraduate at Uva Wellassa University (Expected Graduation: 2027), based in Matara, Sri Lanka, focused on launching my career in Software Engineering and Full-Stack Web Development.\n\nThrough university and personal software projects, I have gained hands-on experience across the full development lifecycle — designing responsive frontend interfaces with React, Next.js, TypeScript, JavaScript, and Tailwind CSS, developing backend services and REST APIs with Node.js, PHP, Java, and Python, and modeling relational and NoSQL databases with PostgreSQL, MongoDB, and MySQL alongside Git/GitHub, Docker, AWS, and Firebase.\n\nI am actively looking for Full-Stack Developer and Software Engineering opportunities (internships or associate/junior roles) where I can solve real-world engineering problems, write maintainable code, and grow alongside experienced engineering teams.',
  location: 'Matara, Sri Lanka',
  email: 'nusarabiz@gmail.com',
  phone: '+94771497641',
  avatarUrl: null,
  resumeUrl: null,
  githubUrl: 'https://github.com/TDNusara',
  linkedinUrl: 'https://www.linkedin.com/in/nusara-nuwanupul',
  twitterUrl: null,
  openForWork: true,
};

const initialSkills: Skill[] = [
  { id: '1', name: 'React', category: 'Frontend', proficiency: 90, icon: 'React', isFeatured: true, displayOrder: 1 },
  { id: '2', name: 'Next.js', category: 'Frontend', proficiency: 85, icon: 'NextJS', isFeatured: true, displayOrder: 2 },
  { id: '3', name: 'TypeScript', category: 'Frontend', proficiency: 85, icon: 'TypeScript', isFeatured: true, displayOrder: 3 },
  { id: '4', name: 'JavaScript', category: 'Frontend', proficiency: 92, icon: 'JavaScript', isFeatured: true, displayOrder: 4 },
  { id: '5', name: 'Tailwind CSS', category: 'Frontend', proficiency: 92, icon: 'Tailwind', isFeatured: true, displayOrder: 5 },
  { id: '6', name: 'HTML5', category: 'Frontend', proficiency: 95, icon: 'HTML5', isFeatured: false, displayOrder: 6 },
  { id: '7', name: 'CSS3', category: 'Frontend', proficiency: 90, icon: 'CSS3', isFeatured: false, displayOrder: 7 },
  { id: '8', name: 'Node.js', category: 'Backend', proficiency: 88, icon: 'NodeJS', isFeatured: true, displayOrder: 8 },
  { id: '9', name: 'Express.js', category: 'Backend', proficiency: 88, icon: 'Express', isFeatured: true, displayOrder: 9 },
  { id: '10', name: 'Java', category: 'Backend', proficiency: 82, icon: 'Java', isFeatured: true, displayOrder: 10 },
  { id: '11', name: 'Python', category: 'Backend', proficiency: 80, icon: 'Python', isFeatured: true, displayOrder: 11 },
  { id: '12', name: 'PHP', category: 'Backend', proficiency: 75, icon: 'PHP', isFeatured: false, displayOrder: 12 },
  { id: '13', name: 'PostgreSQL', category: 'Databases', proficiency: 85, icon: 'PostgreSQL', isFeatured: true, displayOrder: 13 },
  { id: '14', name: 'MongoDB', category: 'Databases', proficiency: 84, icon: 'MongoDB', isFeatured: true, displayOrder: 14 },
  { id: '15', name: 'MySQL', category: 'Databases', proficiency: 85, icon: 'MySQL', isFeatured: false, displayOrder: 15 },
  { id: '16', name: 'REST API', category: 'DevOps & Cloud', proficiency: 92, icon: 'Api', isFeatured: true, displayOrder: 16 },
  { id: '17', name: 'Git', category: 'Tools', proficiency: 90, icon: 'Git', isFeatured: true, displayOrder: 17 },
  { id: '18', name: 'GitHub', category: 'Tools', proficiency: 92, icon: 'GitHub', isFeatured: true, displayOrder: 18 },
  { id: '19', name: 'Docker', category: 'DevOps & Cloud', proficiency: 75, icon: 'Docker', isFeatured: false, displayOrder: 19 },
  { id: '20', name: 'AWS', category: 'DevOps & Cloud', proficiency: 70, icon: 'AWS', isFeatured: false, displayOrder: 20 },
  { id: '21', name: 'Firebase', category: 'DevOps & Cloud', proficiency: 78, icon: 'Firebase', isFeatured: false, displayOrder: 21 },
  { id: '22', name: 'Problem Solving', category: 'Soft Skills', proficiency: 95, icon: 'Brain', isFeatured: true, displayOrder: 22 },
  { id: '23', name: 'Teamwork', category: 'Soft Skills', proficiency: 95, icon: 'Users', isFeatured: true, displayOrder: 23 },
  { id: '24', name: 'Leadership', category: 'Soft Skills', proficiency: 90, icon: 'Shield', isFeatured: false, displayOrder: 24 },
  { id: '25', name: 'Quick Learning', category: 'Soft Skills', proficiency: 95, icon: 'Zap', isFeatured: true, displayOrder: 25 },
  { id: '26', name: 'Time Management', category: 'Soft Skills', proficiency: 90, icon: 'Clock', isFeatured: false, displayOrder: 26 },
  { id: '27', name: 'Creativity', category: 'Soft Skills', proficiency: 88, icon: 'Sparkles', isFeatured: false, displayOrder: 27 },
  { id: '28', name: 'Adaptability', category: 'Soft Skills', proficiency: 92, icon: 'Shuffle', isFeatured: false, displayOrder: 28 },
  { id: '29', name: 'Communication', category: 'Soft Skills', proficiency: 92, icon: 'MessageSquare', isFeatured: false, displayOrder: 29 },
];

const initialExperiences: Experience[] = [
  {
    id: '1',
    organization: 'IEEE Uva Wellassa University Student Branch (IEEE RAS)',
    position: 'Webmaster — IEEE Robotics and Automation Society',
    location: 'Uva Wellassa University, Badulla, Sri Lanka',
    employmentType: 'Volunteer / Leadership',
    description:
      'Serving as Webmaster for the IEEE Robotics and Automation Society (IEEE RAS) Student Branch Chapter, contributing to technical initiatives, web presence, and collaborative engineering activities.',
    responsibilities:
      'Maintaining web platforms, supporting technical events, and collaborating with student branch committees on digital initiatives.',
    startDate: '2024-01-01',
    isCurrent: true,
    displayOrder: 1,
  },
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
    title: 'Webmaster — IEEE Robotics and Automation Society (IEEE RAS)',
    category: 'Leadership',
    dateAchieved: '2024-01-01',
    description:
      'Appointed Webmaster at the IEEE Uva Wellassa University Student Branch, contributing to technical web solutions and collaborative community activities.',
    displayOrder: 1,
  },
  {
    id: '2',
    title: 'School Head Prefect',
    category: 'Leadership',
    dateAchieved: '2021-01-01',
    description:
      'Served as School Head Prefect, strengthening leadership, team coordination, responsibility, and communication skills.',
    displayOrder: 2,
  },
  {
    id: '3',
    title: 'Karate Practitioner & Tournament Competitor',
    category: 'Karate',
    dateAchieved: '2023-08-15',
    description:
      'Dedicated martial artist competing in regional karate tournaments. Cultivating strategic resilience, mental fortitude, and agility.',
    displayOrder: 3,
  },
  {
    id: '4',
    title: 'Competitive University Admission - Uva Wellassa University',
    category: 'Academic',
    dateAchieved: '2023-01-10',
    description:
      'Selected for the BSc in Computer Science and Technology program via national competitive higher education examinations.',
    displayOrder: 4,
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
  experiences: initialExperiences,
  educations: initialEducation,
  certifications: [],
  achievements: initialAchievements,
  loading: false,
  refreshData: async () => { },
});

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<Profile | null>(initialProfile);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [experiences, setExperiences] = useState<Experience[]>(initialExperiences);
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
