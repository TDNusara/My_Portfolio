import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding for Nusara Nuwanupul (NSR)...');

  // 1. Seed Admin Account
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@nusara.dev';
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'AdminPassword123!';
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {
      username: adminUsername,
      passwordHash,
    },
    create: {
      email: adminEmail,
      username: adminUsername,
      passwordHash,
      role: 'admin',
    },
  });
  console.log(`✅ Admin account configured: ${admin.username} (${admin.email})`);

  // 2. Seed Developer Profile
  const existingProfile = await prisma.profile.findFirst();
  const profileData = {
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
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    resumeUrl: '',
    githubUrl: 'https://github.com/TDNusara',
    linkedinUrl: 'https://www.linkedin.com/in/nusara-nuwanupul',
    twitterUrl: '',
    openForWork: true,
  };

  if (existingProfile) {
    await prisma.profile.update({
      where: { id: existingProfile.id },
      data: profileData,
    });
  } else {
    await prisma.profile.create({
      data: profileData,
    });
  }
  console.log('✅ Developer profile updated for Nusara Nuwanupul.');

  // 3. Seed Skills
  const skillsList = [
    // Frontend
    { name: 'React', category: 'Frontend', proficiency: 90, icon: 'React', isFeatured: true, displayOrder: 1 },
    { name: 'Next.js', category: 'Frontend', proficiency: 85, icon: 'NextJS', isFeatured: true, displayOrder: 2 },
    { name: 'TypeScript', category: 'Frontend', proficiency: 85, icon: 'TypeScript', isFeatured: true, displayOrder: 3 },
    { name: 'JavaScript', category: 'Frontend', proficiency: 92, icon: 'JavaScript', isFeatured: true, displayOrder: 4 },
    { name: 'Tailwind CSS', category: 'Frontend', proficiency: 92, icon: 'Tailwind', isFeatured: true, displayOrder: 5 },
    { name: 'HTML5', category: 'Frontend', proficiency: 95, icon: 'HTML5', isFeatured: false, displayOrder: 6 },
    { name: 'CSS3', category: 'Frontend', proficiency: 90, icon: 'CSS3', isFeatured: false, displayOrder: 7 },

    // Backend
    { name: 'Node.js', category: 'Backend', proficiency: 88, icon: 'NodeJS', isFeatured: true, displayOrder: 7 },
    { name: 'Express.js', category: 'Backend', proficiency: 88, icon: 'Express', isFeatured: true, displayOrder: 8 },
    { name: 'Java', category: 'Backend', proficiency: 82, icon: 'Java', isFeatured: true, displayOrder: 9 },
    { name: 'Python', category: 'Backend', proficiency: 80, icon: 'Python', isFeatured: true, displayOrder: 10 },
    { name: 'PHP', category: 'Backend', proficiency: 75, icon: 'PHP', isFeatured: false, displayOrder: 11 },

    // Databases
    { name: 'PostgreSQL', category: 'Databases', proficiency: 85, icon: 'PostgreSQL', isFeatured: true, displayOrder: 12 },
    { name: 'MongoDB', category: 'Databases', proficiency: 84, icon: 'MongoDB', isFeatured: true, displayOrder: 13 },
    { name: 'MySQL', category: 'Databases', proficiency: 85, icon: 'MySQL', isFeatured: false, displayOrder: 14 },

    // DevOps / Cloud / Other
    { name: 'REST API', category: 'DevOps & Cloud', proficiency: 92, icon: 'Api', isFeatured: true, displayOrder: 15 },
    { name: 'Git', category: 'Tools', proficiency: 90, icon: 'Git', isFeatured: true, displayOrder: 16 },
    { name: 'GitHub', category: 'Tools', proficiency: 92, icon: 'GitHub', isFeatured: true, displayOrder: 17 },
    { name: 'Docker', category: 'DevOps & Cloud', proficiency: 75, icon: 'Docker', isFeatured: false, displayOrder: 18 },
    { name: 'AWS', category: 'DevOps & Cloud', proficiency: 70, icon: 'AWS', isFeatured: false, displayOrder: 19 },
    { name: 'Firebase', category: 'DevOps & Cloud', proficiency: 78, icon: 'Firebase', isFeatured: false, displayOrder: 20 },

    // Soft Skills
    { name: 'Problem Solving', category: 'Soft Skills', proficiency: 95, icon: 'Brain', isFeatured: true, displayOrder: 21 },
    { name: 'Teamwork', category: 'Soft Skills', proficiency: 95, icon: 'Users', isFeatured: true, displayOrder: 22 },
    { name: 'Leadership', category: 'Soft Skills', proficiency: 90, icon: 'Shield', isFeatured: false, displayOrder: 23 },
    { name: 'Quick Learning', category: 'Soft Skills', proficiency: 95, icon: 'Zap', isFeatured: true, displayOrder: 24 },
    { name: 'Time Management', category: 'Soft Skills', proficiency: 90, icon: 'Clock', isFeatured: false, displayOrder: 25 },
    { name: 'Creativity', category: 'Soft Skills', proficiency: 88, icon: 'Sparkles', isFeatured: false, displayOrder: 26 },
    { name: 'Adaptability', category: 'Soft Skills', proficiency: 92, icon: 'Shuffle', isFeatured: false, displayOrder: 27 },
    { name: 'Communication', category: 'Soft Skills', proficiency: 92, icon: 'MessageSquare', isFeatured: false, displayOrder: 28 },
  ];

  await prisma.skill.deleteMany({});
  for (const skill of skillsList) {
    await prisma.skill.create({ data: skill });
  }
  console.log(`✅ Seeded ${skillsList.length} technical and soft skills.`);

  // 4. Seed Education
  await prisma.education.deleteMany({});
  await prisma.education.create({
    data: {
      institution: 'Uva Wellassa University',
      degree: 'BSc in Computer Science and Technology',
      fieldOfStudy: 'Computer Science & Technology',
      startDate: new Date('2023-01-01'),
      expectedGraduation: '2027',
      location: 'Badulla, Sri Lanka',
      description:
        'Focusing on Software Engineering, Data Structures & Algorithms, Database Systems, Object-Oriented Programming (Java/C++), and Web Application Architectures.',
      displayOrder: 1,
    },
  });
  console.log('✅ Education record seeded: Uva Wellassa University (Expected 2027).');

  // 5. Seed Initial Projects (Curated showcases with clear placeholder marks for admin extension)
  await prisma.project.deleteMany({});
  const project1 = await prisma.project.create({
    data: {
      title: 'Full-Stack Enterprise Portfolio & Admin CMS',
      slug: 'fullstack-portfolio-admin-cms',
      shortDesc: 'A dynamic, database-driven developer portfolio platform with a dedicated, role-guarded Admin Management Panel.',
      fullDesc:
        'Engineered an enterprise-grade portfolio and dynamic content management system. Features clean REST architecture with Express, TypeScript, Prisma ORM, and PostgreSQL. Equipped with JWT authentication, role guards, automated rate-limiting, and an interactive React frontend supporting dark/light mode.',
      category: 'Full-Stack',
      projectRole: 'Lead Full-Stack Developer',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      githubUrl: 'https://github.com/nusaranuwanupul/portfolio',
      liveDemoUrl: 'https://nusara.dev',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-03-01'),
      isFeatured: true,
      status: 'Completed',
      displayOrder: 1,
      technologies: {
        create: [
          { name: 'React' },
          { name: 'TypeScript' },
          { name: 'Node.js' },
          { name: 'Express.js' },
          { name: 'PostgreSQL' },
          { name: 'Prisma' },
          { name: 'Tailwind CSS' },
        ],
      },
      features: {
        create: [
          { title: 'Secure Admin CMS', description: 'Complete CRUD for projects, skills, and credentials with JWT security.' },
          { title: 'Dynamic Content Engine', description: '100% database-backed state with zero hardcoded entries.' },
          { title: 'Responsive NSR Theme', description: 'Tailwind dark/light system with smooth micro-interactions.' },
        ],
      },
    },
  });

  const project2 = await prisma.project.create({
    data: {
      title: 'Academic & Task Workflow Management System',
      slug: 'academic-workflow-manager',
      shortDesc: 'High-performance student task scheduler and productivity manager built with React, Node, and MongoDB.',
      fullDesc:
        'Designed to streamline academic project submissions, assignment tracking, and collaborative study group planning. Employs RESTful endpoints, real-time status badges, and interactive calendars.',
      category: 'Full-Stack',
      projectRole: 'Full-Stack Developer',
      imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
      githubUrl: 'https://github.com/nusaranuwanupul/workflow-manager',
      liveDemoUrl: '',
      startDate: new Date('2023-06-01'),
      endDate: new Date('2023-09-01'),
      isFeatured: true,
      status: 'Completed',
      displayOrder: 2,
      technologies: {
        create: [
          { name: 'Node.js' },
          { name: 'Express.js' },
          { name: 'MongoDB' },
          { name: 'React' },
          { name: 'Tailwind CSS' },
        ],
      },
      features: {
        create: [
          { title: 'Task Scheduling', description: 'Automated milestone tracking with priority flags.' },
          { title: 'RESTful API Services', description: 'Clean controller-service abstraction.' },
        ],
      },
    },
  });
  console.log(`✅ Seeded sample starter projects (${project1.title}, ${project2.title}).`);

  // 6. Seed Experience (IEEE RAS Webmaster)
  await prisma.experience.deleteMany({});
  await prisma.experience.create({
    data: {
      organization: 'IEEE Uva Wellassa University Student Branch (IEEE RAS)',
      position: 'Webmaster — IEEE Robotics and Automation Society',
      location: 'Uva Wellassa University, Badulla, Sri Lanka',
      employmentType: 'Volunteer / Leadership',
      description:
        'Serving as Webmaster for the IEEE Robotics and Automation Society (IEEE RAS) Student Branch Chapter, contributing to technical initiatives, web presence, and collaborative engineering activities.',
      responsibilities:
        'Maintaining web platforms, supporting technical events, and collaborating with student branch committees on digital initiatives.',
      startDate: new Date('2024-01-01'),
      isCurrent: true,
      displayOrder: 1,
    },
  });
  console.log('✅ Experience record seeded: IEEE RAS Webmaster.');

  // 7. Seed Achievements (Leadership, Karate & Academic Pursuits)
  await prisma.achievement.deleteMany({});
  await prisma.achievement.createMany({
    data: [
      {
        title: 'Webmaster — IEEE Robotics and Automation Society (IEEE RAS)',
        category: 'Leadership',
        dateAchieved: new Date('2024-01-01'),
        description:
          'Appointed Webmaster at the IEEE Uva Wellassa University Student Branch, contributing to technical web solutions and collaborative community activities.',
        displayOrder: 1,
      },
      {
        title: 'School Head Prefect',
        category: 'Leadership',
        dateAchieved: new Date('2021-01-01'),
        description:
          'Served as School Head Prefect, strengthening leadership, team coordination, responsibility, and communication skills.',
        displayOrder: 2,
      },
      {
        title: 'Karate Practitioner & Tournament Competitor',
        category: 'Karate',
        dateAchieved: new Date('2023-08-15'),
        description:
          'Dedicated karate athlete cultivating mental resilience, physical agility, and strategic focus across regional martial arts championships.',
        displayOrder: 3,
      },
      {
        title: 'Undergraduate Computer Science Enrolment - Uva Wellassa University',
        category: 'Academic',
        dateAchieved: new Date('2023-01-10'),
        description:
          'Admitted to the BSc in Computer Science and Technology programme through competitive national university examination rankings.',
        displayOrder: 4,
      },
    ],
  });
  console.log('✅ Seeded Achievements (Leadership, Karate & Academic records).');

  console.log('✨ Database seeding successfully finished for Nusara Nuwanupul!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
