import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Profile from './models/Profile.js';
import Skill from './models/Skill.js';
import Project from './models/Project.js';
import Blog from './models/Blog.js';
import Certificate from './models/Certificate.js';
import Experience from './models/Experience.js';
import Block from './models/Block.js';

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    await Promise.all([
      User.deleteMany(),
      Profile.deleteMany(),
      Skill.deleteMany(),
      Project.deleteMany(),
      Blog.deleteMany(),
      Certificate.deleteMany(),
      Experience.deleteMany(),
      Block.deleteMany(),
    ]);

    await User.create({
      name: 'Sivanesan Gabilan',
      email: process.env.ADMIN_EMAIL || 'sivanesangabilan2001@gmail.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@Portfolio2026',
    });

    await Profile.create({
      name: 'Sivanesan Gabilan',
      role: 'Software Engineering Student',
      shortIntro:
        'Ambitious software engineering student skilled in Java, C++, and JavaScript. Building modern web applications with the MERN stack.',
      bio: `I am an ambitious software engineering student skilled in Java, C++, and JavaScript, with web application experience. I seek an internship to apply my knowledge, gain practical experience, and contribute to innovative projects. I have strong problem-solving and teamwork skills.

Currently pursuing my B.Sc. (Hons) in Information Technology, specialized in Software Engineering at Sri Lanka Institute of Information Technology (SLIIT). I am passionate about building scalable, user-friendly applications and continuously learning new technologies.`,
      location: 'Colombo, Sri Lanka',
      email: 'sivanesangabilan2001@gmail.com',
      phone: '+94 776914430',
      linkedin: 'https://linkedin.com/in/sivanesangabilan',
      github: 'https://github.com/sivanesangabilan',
      availableForWork: true,
      heroStats: [
        { label: 'Projects Completed', value: 5, suffix: '+' },
        { label: 'Technologies', value: 15, suffix: '+' },
        { label: 'Years of Study', value: 3, suffix: '' },
        { label: 'Certifications', value: 2, suffix: '' },
      ],
      socialLinks: [
        { platform: 'LinkedIn', url: 'https://linkedin.com/in/sivanesangabilan', icon: 'linkedin' },
        { platform: 'GitHub', url: 'https://github.com/sivanesangabilan', icon: 'github' },
        { platform: 'Email', url: 'mailto:sivanesangabilan2001@gmail.com', icon: 'mail' },
      ],
    });

    const skills = [
      { name: 'Java', category: 'Programming', percentage: 85, color: '#f89820', order: 1 },
      { name: 'JavaScript', category: 'Programming', percentage: 88, color: '#f7df1e', order: 2 },
      { name: 'C++', category: 'Programming', percentage: 80, color: '#00599c', order: 3 },
      { name: 'HTML', category: 'Programming', percentage: 90, color: '#e34f26', order: 4 },
      { name: 'CSS', category: 'Programming', percentage: 88, color: '#1572b6', order: 5 },
      { name: 'Kotlin', category: 'Programming', percentage: 70, color: '#7f52ff', order: 6 },
      { name: 'PHP', category: 'Programming', percentage: 75, color: '#777bb4', order: 7 },
      { name: 'SQL', category: 'Programming', percentage: 82, color: '#4479a1', order: 8 },
      { name: 'Express.js', category: 'Framework', percentage: 85, color: '#68a063', order: 9 },
      { name: 'React', category: 'Framework', percentage: 88, color: '#61dafb', order: 10 },
      { name: 'Bootstrap', category: 'Framework', percentage: 80, color: '#7952b3', order: 11 },
      { name: 'Tailwind CSS', category: 'Framework', percentage: 90, color: '#06b6d4', order: 12 },
      { name: 'MongoDB', category: 'Database', percentage: 85, color: '#47a248', order: 13 },
      { name: 'MySQL', category: 'Database', percentage: 80, color: '#00758f', order: 14 },
      { name: 'Git', category: 'Tools', percentage: 85, color: '#f05032', order: 15 },
      { name: 'GitHub', category: 'Tools', percentage: 88, color: '#181717', order: 16 },
      { name: 'VS Code', category: 'Tools', percentage: 92, color: '#007acc', order: 17 },
      { name: 'Android Studio', category: 'Tools', percentage: 75, color: '#3ddc84', order: 18 },
      { name: 'Postman', category: 'Tools', percentage: 85, color: '#ff6c37', order: 19 },
      { name: 'Node.js', category: 'Tools', percentage: 85, color: '#339933', order: 20 },
      { name: 'Vite', category: 'Tools', percentage: 80, color: '#646cff', order: 21 },
      { name: 'OOP', category: 'Concepts', percentage: 88, color: '#6366f1', order: 22 },
      { name: 'Design Patterns', category: 'Concepts', percentage: 75, color: '#8b5cf6', order: 23 },
    ];
    await Skill.insertMany(skills);

    const projects = [
      {
        title: 'Online E-commerce Web Application',
        shortDescription: 'Full-stack MERN e-commerce platform with OTP verification and Cloudinary integration.',
        fullDescription:
          'Developed a full-stack e-commerce platform using MongoDB, Express.js, React, and Node.js. Designed a modern and responsive UI with Tailwind CSS. Implemented OTP verification for secure user authentication. Integrated Cloudinary for efficient media storage and management. Added email alerts for order confirmations and notifications.',
        techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS', 'Cloudinary'],
        features: [
          'OTP verification for secure authentication',
          'Product catalog with search and filters',
          'Shopping cart and checkout flow',
          'Cloudinary media management',
          'Email order confirmations',
          'Admin dashboard for product management',
        ],
        liveUrl: 'https://adssaya-multi-choice.vercel.app/',
        featured: true,
        category: 'Web Development',
        semester: 'Real Client Project',
        order: 1,
      },
      {
        title: 'Online Hotel Reservation Management System',
        shortDescription: 'MERN stack hotel booking system with real-time availability and email notifications.',
        fullDescription:
          'Developed a full-stack hotel reservation system using MongoDB, Express.js, React, and Node.js. Designed a responsive and modern UI using Tailwind CSS. Implemented features such as room booking, user authentication, and real-time availability updates. Integrated email alerts for booking confirmations and notifications.',
        techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS'],
        features: [
          'Room booking with date selection',
          'Real-time availability updates',
          'User authentication',
          'Email booking confirmations',
          'Admin room management',
          'Responsive modern UI',
        ],
        featured: true,
        category: 'Web Development',
        semester: 'SLIIT - 2nd Year 2nd Semester',
        order: 2,
      },
      {
        title: 'Online Musical Instrument Store',
        shortDescription: 'Java-based web application for browsing, cart management, and order processing.',
        fullDescription:
          'Developed a web-based musical instrument store using Java for backend development. Implemented features such as product browsing, user authentication, shopping cart, and order management. Designed an interactive and user-friendly interface for a seamless shopping experience.',
        techStack: ['Java', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        features: [
          'Product browsing and search',
          'User authentication',
          'Shopping cart functionality',
          'Order management system',
          'Interactive user interface',
        ],
        featured: false,
        category: 'Web Development',
        semester: 'SLIIT - 2nd Year 1st Semester',
        order: 3,
      },
      {
        title: 'Online Salon Booking System',
        shortDescription: 'PHP web application with appointment scheduling and admin dashboard.',
        fullDescription:
          'Developed a web-based salon booking system using HTML, CSS, JavaScript, PHP, and MySQL. Implemented user authentication, appointment scheduling, and an admin dashboard for managing bookings. Designed a responsive UI to enhance user experience.',
        techStack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        features: [
          'User authentication',
          'Appointment scheduling',
          'Admin booking management',
          'Responsive UI design',
          'MySQL data management',
        ],
        featured: false,
        category: 'Web Development',
        semester: 'SLIIT - 1st Year 2nd Semester',
        order: 4,
      },
    ];
    await Project.insertMany(projects);

    await Experience.insertMany([
      {
        title: 'B.Sc. (Hons) in Information Technology',
        company: 'Sri Lanka Institute of Information Technology (SLIIT)',
        location: 'Malabe, Sri Lanka',
        type: 'education',
        startDate: '2023',
        endDate: '2026',
        current: true,
        description: 'Specialized in Software Engineering. Focus on full-stack development, software design patterns, and modern web technologies.',
        highlights: [
          'Software Engineering specialization',
          'Full-stack MERN development',
          'Object-Oriented Programming',
          'Design Patterns',
        ],
        order: 1,
      },
    ]);

    await Certificate.insertMany([
      {
        title: 'Diploma - Ethical Hacking & Cyber Security',
        issuer: 'Hearty and Care International',
        date: '2024',
        description:
          'Studied basic protection techniques and vulnerability assessment. Gained knowledge of ethical hacking fundamentals and security best practices. Learned how to identify and mitigate common cybersecurity threats.',
        order: 1,
      },
      {
        title: 'Diploma - Business Management',
        issuer: 'Hearty and Care International',
        date: '2024',
        description:
          'Gained foundational knowledge in business management principles. Studied key areas such as leadership, marketing, finance, and operations. Developed an understanding of business strategy and decision-making.',
        order: 2,
      },
    ]);

    await Blog.insertMany([
      {
        title: 'Getting Started with the MERN Stack',
        excerpt: 'A comprehensive guide to building full-stack applications with MongoDB, Express, React, and Node.js.',
        content: `# Getting Started with the MERN Stack

The MERN stack is one of the most popular technology stacks for building modern web applications. It consists of:

- **MongoDB** - NoSQL database
- **Express.js** - Web framework for Node.js
- **React** - Frontend library
- **Node.js** - JavaScript runtime

## Why MERN?

MERN allows developers to use JavaScript across the entire stack, making development faster and more consistent. It's perfect for building scalable, real-time applications.

## Getting Started

1. Set up your MongoDB database
2. Create an Express API
3. Build your React frontend
4. Connect everything together

Happy coding!`,
        status: 'published',
        tags: ['MERN', 'JavaScript', 'Web Development'],
        readTime: 5,
      },
      {
        title: 'Building Secure Authentication with JWT',
        excerpt: 'Learn how to implement JWT-based authentication in your Node.js applications.',
        content: `# Building Secure Authentication with JWT

JSON Web Tokens (JWT) provide a secure way to authenticate users in modern web applications.

## How JWT Works

1. User logs in with credentials
2. Server validates and returns a signed token
3. Client stores token and sends it with requests
4. Server verifies token on protected routes

## Best Practices

- Use strong secrets
- Set appropriate expiration times
- Store tokens securely
- Always use HTTPS in production`,
        status: 'published',
        tags: ['Security', 'JWT', 'Node.js'],
        readTime: 4,
      },
    ]);

    await Block.insertMany([
      {
        type: 'achievements',
        title: 'Key Achievements',
        subtitle: 'Milestones in my journey',
        visible: true,
        order: 1,
        items: [
          {
            title: 'Real Client Project',
            description: 'Delivered a production e-commerce platform for a real client using MERN stack.',
            date: '2025',
          },
          {
            title: 'Cyber Security Diploma',
            description: 'Completed Ethical Hacking & Cyber Security certification.',
            date: '2024',
          },
          {
            title: 'SLIIT Software Engineering',
            description: 'Pursuing B.Sc. (Hons) IT with Software Engineering specialization.',
            date: '2023-2026',
          },
        ],
      },
      {
        type: 'timeline',
        title: 'Academic Timeline',
        subtitle: 'My educational journey',
        visible: true,
        order: 2,
        items: [
          { title: 'Started SLIIT', description: 'B.Sc. IT - Software Engineering', date: '2023' },
          { title: '1st Year Projects', description: 'Salon Booking System (PHP)', date: '2024' },
          { title: '2nd Year Projects', description: 'Musical Store (Java) & Hotel System (MERN)', date: '2025' },
          { title: 'Client Project', description: 'E-commerce Platform (MERN)', date: '2025' },
        ],
      },
    ]);

    console.log('✅ Database seeded successfully!');
    console.log(`📧 Admin Email: ${process.env.ADMIN_EMAIL}`);
    console.log(`🔑 Admin Password: ${process.env.ADMIN_PASSWORD}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seed();
