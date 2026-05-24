import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Clean existing data
  await prisma.notification.deleteMany()
  await prisma.report.deleteMany()
  await prisma.outreach.deleteMany()
  await prisma.shortlist.deleteMany()
  await prisma.recruiterSave.deleteMany()
  await prisma.collaborationRequest.deleteMany()
  await prisma.teamMember.deleteMany()
  await prisma.idea.deleteMany()
  await prisma.project.deleteMany()
  await prisma.studentProfile.deleteMany()
  await prisma.recruiterProfile.deleteMany()
  await prisma.profileView.deleteMany()
  await prisma.account.deleteMany()
  await prisma.session.deleteMany()
  await prisma.user.deleteMany()

  const hashedPassword = await bcrypt.hash('password123', 12)

  // Admin
  const admin = await prisma.user.create({
    data: {
      email: 'admin@ideaforge.dev',
      password: hashedPassword,
      name: 'Alex Admin',
      role: 'ADMIN',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    },
  })

  // Recruiters
  const recruiterData = [
    { name: 'Sarah Chen', email: 'sarah@google.com', company: 'Google', designation: 'Senior Technical Recruiter', industry: 'Technology', companySize: '10000+', website: 'https://google.com' },
    { name: 'Raj Patel', email: 'raj@microsoft.com', company: 'Microsoft', designation: 'Engineering Recruiter', industry: 'Technology', companySize: '10000+', website: 'https://microsoft.com' },
    { name: 'Emma Thompson', email: 'emma@stripe.com', company: 'Stripe', designation: 'Talent Acquisition Lead', industry: 'Fintech', companySize: '1000-5000', website: 'https://stripe.com' },
    { name: 'David Kim', email: 'david@netflix.com', company: 'Netflix', designation: 'Tech Recruiter', industry: 'Entertainment', companySize: '5000-10000', website: 'https://netflix.com' },
    { name: 'Priya Sharma', email: 'priya@razorpay.com', company: 'Razorpay', designation: 'Campus Recruiter', industry: 'Fintech', companySize: '1000-5000', website: 'https://razorpay.com' },
  ]

  const recruiters = []
  for (const r of recruiterData) {
    const user = await prisma.user.create({
      data: {
        email: r.email,
        password: hashedPassword,
        name: r.name,
        role: 'RECRUITER',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${r.name}`,
        recruiterProfile: {
          create: {
            company: r.company,
            designation: r.designation,
            industry: r.industry,
            companySize: r.companySize,
            website: r.website,
            about: `Recruiter at ${r.company}, looking for top engineering talent.`,
          },
        },
      },
    })
    recruiters.push(user)
  }

  // Students
  const studentData = [
    {
      name: 'Arjun Mehta', email: 'arjun@student.iitb.ac.in', college: 'IIT Bombay', degree: 'B.Tech', year: 3,
      domain: ['Full Stack', 'ML/AI'], skills: ['React', 'Node.js', 'Python', 'TensorFlow', 'PostgreSQL'],
      bio: 'Passionate full-stack developer and ML enthusiast building products that scale.',
      github: 'https://github.com/arjunmehta', linkedin: 'https://linkedin.com/in/arjunmehta',
      lookingFor: ['internship', 'full-time'],
    },
    {
      name: 'Sneha Reddy', email: 'sneha@student.bits.ac.in', college: 'BITS Pilani', degree: 'B.Tech', year: 4,
      domain: ['Mobile', 'Backend'], skills: ['Flutter', 'Dart', 'Go', 'Redis', 'Docker'],
      bio: 'Mobile-first developer with a love for clean architecture and performance optimization.',
      github: 'https://github.com/snehareddy', linkedin: 'https://linkedin.com/in/snehareddy',
      lookingFor: ['full-time', 'collaboration'],
    },
    {
      name: 'Vikram Singh', email: 'vikram@student.iitd.ac.in', college: 'IIT Delhi', degree: 'M.Tech', year: 2,
      domain: ['Blockchain', 'Web3'], skills: ['Solidity', 'Ethereum', 'React', 'Hardhat', 'TypeScript'],
      bio: 'Web3 developer building decentralized applications for the future of finance.',
      github: 'https://github.com/vikramsingh', linkedin: 'https://linkedin.com/in/vikramsingh',
      lookingFor: ['internship', 'collaboration'],
    },
    {
      name: 'Ananya Gupta', email: 'ananya@student.nit.ac.in', college: 'NIT Trichy', degree: 'B.Tech', year: 3,
      domain: ['Data Science', 'ML/AI'], skills: ['Python', 'PyTorch', 'Scikit-learn', 'SQL', 'Tableau'],
      bio: 'Data scientist passionate about turning raw data into actionable insights.',
      github: 'https://github.com/ananyagupta', linkedin: 'https://linkedin.com/in/ananyagupta',
      lookingFor: ['internship'],
    },
    {
      name: 'Karan Joshi', email: 'karan@student.iiit.ac.in', college: 'IIIT Hyderabad', degree: 'B.Tech', year: 2,
      domain: ['DevOps', 'Cloud'], skills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD', 'Linux'],
      bio: 'Cloud-native engineer obsessed with automation and reliability engineering.',
      github: 'https://github.com/karanjoshi', linkedin: 'https://linkedin.com/in/karanjoshi',
      lookingFor: ['internship', 'full-time'],
    },
    {
      name: 'Meera Iyer', email: 'meera@student.iitm.ac.in', college: 'IIT Madras', degree: 'B.Tech', year: 4,
      domain: ['Frontend', 'UI/UX'], skills: ['React', 'Vue.js', 'Figma', 'TypeScript', 'CSS'],
      bio: 'Frontend developer and designer creating beautiful, accessible web experiences.',
      github: 'https://github.com/meeraiyer', linkedin: 'https://linkedin.com/in/meeraiyer',
      lookingFor: ['full-time', 'freelance'],
    },
    {
      name: 'Rohan Verma', email: 'rohan@student.dtu.ac.in', college: 'DTU Delhi', degree: 'B.Tech', year: 3,
      domain: ['Cybersecurity', 'Systems'], skills: ['C++', 'Python', 'Networking', 'Pentesting', 'Linux'],
      bio: 'Security researcher and CTF enthusiast, making digital systems safer.',
      github: 'https://github.com/rohanverma', linkedin: 'https://linkedin.com/in/rohanverma',
      lookingFor: ['internship', 'research'],
    },
    {
      name: 'Pooja Nair', email: 'pooja@student.cusat.ac.in', college: 'CUSAT', degree: 'B.Tech', year: 4,
      domain: ['IoT', 'Embedded'], skills: ['C', 'Arduino', 'Raspberry Pi', 'MQTT', 'Python'],
      bio: 'IoT developer building smart systems that connect the physical and digital worlds.',
      github: 'https://github.com/poojanair', linkedin: 'https://linkedin.com/in/poojanair',
      lookingFor: ['internship', 'full-time'],
    },
    {
      name: 'Sahil Agarwal', email: 'sahil@student.iitk.ac.in', college: 'IIT Kanpur', degree: 'B.Tech', year: 2,
      domain: ['Game Dev', 'Graphics'], skills: ['Unity', 'C#', 'OpenGL', 'Blender', 'WebGL'],
      bio: 'Game developer and graphics programmer pushing the boundaries of interactive media.',
      github: 'https://github.com/sahilagarwal', linkedin: 'https://linkedin.com/in/sahilagarwal',
      lookingFor: ['internship', 'collaboration'],
    },
    {
      name: 'Divya Krishnamurthy', email: 'divya@student.vit.ac.in', college: 'VIT Vellore', degree: 'B.Tech', year: 3,
      domain: ['Full Stack', 'Cloud'], skills: ['Next.js', 'AWS', 'PostgreSQL', 'Redis', 'GraphQL'],
      bio: 'Full-stack developer building SaaS products with modern cloud architecture.',
      github: 'https://github.com/divyakrishn', linkedin: 'https://linkedin.com/in/divyakrishn',
      lookingFor: ['internship', 'full-time'],
    },
    {
      name: 'Amit Tiwari', email: 'amit@student.iitbhu.ac.in', college: 'IIT BHU', degree: 'B.Tech', year: 4,
      domain: ['ML/AI', 'NLP'], skills: ['Python', 'HuggingFace', 'LangChain', 'FastAPI', 'BERT'],
      bio: 'NLP researcher building language models and conversational AI systems.',
      github: 'https://github.com/amittiwari', linkedin: 'https://linkedin.com/in/amittiwari',
      lookingFor: ['research', 'full-time'],
    },
    {
      name: 'Nisha Patel', email: 'nisha@student.nirma.ac.in', college: 'Nirma University', degree: 'B.Tech', year: 3,
      domain: ['Frontend', 'Design'], skills: ['React', 'Tailwind', 'Framer Motion', 'Figma', 'GSAP'],
      bio: 'Creative developer blending design and code to create memorable digital experiences.',
      github: 'https://github.com/nishapatel', linkedin: 'https://linkedin.com/in/nishapatel',
      lookingFor: ['internship', 'freelance'],
    },
    {
      name: 'Gaurav Pandey', email: 'gaurav@student.mnnit.ac.in', college: 'MNNIT Allahabad', degree: 'B.Tech', year: 4,
      domain: ['Backend', 'Systems'], skills: ['Java', 'Spring Boot', 'Kafka', 'MongoDB', 'Microservices'],
      bio: 'Backend engineer specializing in scalable microservices and distributed systems.',
      github: 'https://github.com/gauravpandey', linkedin: 'https://linkedin.com/in/gauravpandey',
      lookingFor: ['full-time'],
    },
    {
      name: 'Tanvi Desai', email: 'tanvi@student.daiict.ac.in', college: 'DAIICT', degree: 'B.Tech', year: 3,
      domain: ['Research', 'CV'], skills: ['Python', 'OpenCV', 'PyTorch', 'MATLAB', 'R'],
      bio: 'Computer vision researcher working on real-time object detection systems.',
      github: 'https://github.com/tanvidesai', linkedin: 'https://linkedin.com/in/tanvidesai',
      lookingFor: ['research', 'internship'],
    },
    {
      name: 'Rahul Bansal', email: 'rahul@student.thapar.ac.in', college: 'Thapar University', degree: 'B.Tech', year: 2,
      domain: ['Full Stack', 'Mobile'], skills: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'TypeScript'],
      bio: 'Cross-platform mobile developer building apps used by thousands of students.',
      github: 'https://github.com/rahulbansal', linkedin: 'https://linkedin.com/in/rahulbansal',
      lookingFor: ['internship', 'collaboration'],
    },
    {
      name: 'Kritika Malhotra', email: 'kritika@student.kiit.ac.in', college: 'KIIT University', degree: 'B.Tech', year: 4,
      domain: ['Data Science', 'Business Intelligence'], skills: ['Python', 'SQL', 'Power BI', 'Pandas', 'Spark'],
      bio: 'Data analyst passionate about making data-driven decisions accessible to everyone.',
      github: 'https://github.com/kritikamalhotra', linkedin: 'https://linkedin.com/in/kritikamalhotra',
      lookingFor: ['full-time', 'internship'],
    },
    {
      name: 'Siddharth Kumar', email: 'siddharth@student.iitg.ac.in', college: 'IIT Guwahati', degree: 'M.Tech', year: 1,
      domain: ['Robotics', 'Embedded'], skills: ['ROS', 'C++', 'Python', 'SLAM', 'Computer Vision'],
      bio: 'Robotics engineer building autonomous systems for real-world navigation challenges.',
      github: 'https://github.com/siddharthkumar', linkedin: 'https://linkedin.com/in/siddharthkumar',
      lookingFor: ['research', 'internship'],
    },
    {
      name: 'Isha Chaudhary', email: 'isha@student.mnit.ac.in', college: 'MNIT Jaipur', degree: 'B.Tech', year: 3,
      domain: ['EdTech', 'Full Stack'], skills: ['React', 'Django', 'PostgreSQL', 'WebSocket', 'Redis'],
      bio: 'EdTech developer building interactive learning platforms for rural students.',
      github: 'https://github.com/ishachaudhary', linkedin: 'https://linkedin.com/in/ishachaudhary',
      lookingFor: ['internship', 'collaboration'],
    },
    {
      name: 'Yash Bhardwaj', email: 'yash@student.pec.ac.in', college: 'PEC Chandigarh', degree: 'B.Tech', year: 4,
      domain: ['FinTech', 'Backend'], skills: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'Docker'],
      bio: 'FinTech developer building payment infrastructure and financial tools.',
      github: 'https://github.com/yashbhardwaj', linkedin: 'https://linkedin.com/in/yashbhardwaj',
      lookingFor: ['full-time'],
    },
    {
      name: 'Aishwarya Rao', email: 'aishwarya@student.iisc.ac.in', college: 'IISc Bangalore', degree: 'M.Tech', year: 2,
      domain: ['Research', 'ML/AI'], skills: ['Python', 'Julia', 'TensorFlow', 'Research', 'Mathematics'],
      bio: 'ML researcher working on interpretable AI and fairness in machine learning systems.',
      github: 'https://github.com/aishwaryarao', linkedin: 'https://linkedin.com/in/aishwaryarao',
      lookingFor: ['research', 'PhD'],
    },
  ]

  const students = []
  for (const s of studentData) {
    const user = await prisma.user.create({
      data: {
        email: s.email,
        password: hashedPassword,
        name: s.name,
        role: 'STUDENT',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${s.name}`,
        studentProfile: {
          create: {
            bio: s.bio,
            college: s.college,
            degree: s.degree,
            year: s.year,
            domain: s.domain,
            skills: s.skills,
            github: s.github,
            linkedin: s.linkedin,
            portfolio: `https://portfolio.dev/${s.name.toLowerCase().replace(' ', '')}`,
            lookingFor: s.lookingFor,
            availability: Math.random() > 0.2,
          },
        },
      },
    })
    students.push(user)
  }

  // Projects
  const projectsData = [
    {
      authorIdx: 0,
      title: 'EduSync — AI-Powered Learning Platform',
      description: 'A personalized learning platform using adaptive algorithms to tailor content to each student\'s learning pace. Features real-time progress tracking, AI-generated quizzes, and collaborative study rooms.',
      techStack: ['Next.js', 'Python', 'TensorFlow', 'PostgreSQL', 'Redis', 'WebSocket'],
      githubUrl: 'https://github.com/arjunmehta/edusync',
      demoUrl: 'https://edusync.vercel.app',
      type: 'TEAM' as const,
      impactMetrics: { users: 2400, universities: 12, satisfactionScore: 4.7, coursesCompleted: 8900 },
      teamIdxs: [0, 5, 17],
      teamRoles: ['Lead Developer', 'UI/UX Developer', 'Backend Developer'],
      teamContributions: [45, 30, 25],
    },
    {
      authorIdx: 1,
      title: 'HealthBridge — Telemedicine App',
      description: 'Cross-platform telemedicine application connecting rural patients with urban doctors. Features real-time video consultations, prescription management, and medicine delivery tracking.',
      techStack: ['Flutter', 'Go', 'PostgreSQL', 'WebRTC', 'Firebase'],
      githubUrl: 'https://github.com/snehareddy/healthbridge',
      demoUrl: 'https://healthbridge.app',
      type: 'TEAM' as const,
      impactMetrics: { consultations: 15000, doctors: 340, villages: 89, satisfaction: 4.8 },
      teamIdxs: [1, 7, 14],
      teamRoles: ['Mobile Lead', 'Backend Developer', 'Full Stack Developer'],
      teamContributions: [50, 30, 20],
    },
    {
      authorIdx: 2,
      title: 'DeFi Lending Protocol',
      description: 'A decentralized lending protocol on Ethereum enabling collateralized loans with dynamic interest rates. Implements flash loans, liquidation mechanisms, and governance voting.',
      techStack: ['Solidity', 'React', 'Hardhat', 'Ethers.js', 'The Graph', 'Chainlink'],
      githubUrl: 'https://github.com/vikramsingh/defi-lending',
      demoUrl: 'https://defi-lending.xyz',
      type: 'OPEN_SOURCE' as const,
      impactMetrics: { tvl: '$2.4M', transactions: 45000, audited: true, github_stars: 1200 },
      teamIdxs: [2],
      teamRoles: ['Blockchain Developer'],
      teamContributions: [100],
    },
    {
      authorIdx: 3,
      title: 'CropSense — Agricultural AI',
      description: 'ML-powered crop disease detection and yield prediction system using satellite imagery and IoT sensor data. Helps farmers make data-driven decisions to maximize yield.',
      techStack: ['Python', 'PyTorch', 'FastAPI', 'PostgreSQL', 'React', 'AWS SageMaker'],
      githubUrl: 'https://github.com/ananyagupta/cropsense',
      demoUrl: 'https://cropsense.ai',
      type: 'RESEARCH' as const,
      impactMetrics: { accuracy: '94.2%', farmers: 1200, cropsSaved: '$890K', villages: 45 },
      teamIdxs: [3, 10, 16],
      teamRoles: ['ML Engineer', 'Data Scientist', 'Backend Developer'],
      teamContributions: [50, 30, 20],
    },
    {
      authorIdx: 4,
      title: 'CloudGuard — Infrastructure Security Scanner',
      description: 'Automated cloud infrastructure security scanner that detects misconfigurations across AWS, GCP, and Azure. Generates compliance reports and remediation guides.',
      techStack: ['Go', 'Terraform', 'Python', 'React', 'PostgreSQL', 'Docker'],
      githubUrl: 'https://github.com/karanjoshi/cloudguard',
      demoUrl: 'https://cloudguard.dev',
      type: 'OPEN_SOURCE' as const,
      impactMetrics: { github_stars: 3400, scansRun: 89000, issuesFound: 245000, companies: 120 },
      teamIdxs: [4, 6],
      teamRoles: ['Lead Engineer', 'Security Researcher'],
      teamContributions: [65, 35],
    },
    {
      authorIdx: 5,
      title: 'DesignFlow — Collaborative Design Tool',
      description: 'Real-time collaborative design tool for teams to create, prototype, and hand off designs. Features component libraries, design tokens, version history, and developer-ready exports.',
      techStack: ['React', 'TypeScript', 'WebSocket', 'Canvas API', 'PostgreSQL', 'Redis'],
      githubUrl: 'https://github.com/meeraiyer/designflow',
      demoUrl: 'https://designflow.app',
      type: 'PERSONAL' as const,
      impactMetrics: { users: 5600, designsCreated: 23000, teamsUsing: 340, retention: '78%' },
      teamIdxs: [5],
      teamRoles: ['Full Stack Designer'],
      teamContributions: [100],
    },
    {
      authorIdx: 6,
      title: 'VulnScout — Penetration Testing Toolkit',
      description: 'Open-source automated penetration testing toolkit for web applications. Performs OWASP Top 10 vulnerability scanning, generates detailed security reports.',
      techStack: ['Python', 'Go', 'React', 'PostgreSQL', 'Docker', 'Celery'],
      githubUrl: 'https://github.com/rohanverma/vulnscout',
      demoUrl: 'https://vulnscout.io',
      type: 'OPEN_SOURCE' as const,
      impactMetrics: { github_stars: 5600, vulnerabilitiesFound: 124000, scanRuns: 450000, cves: 23 },
      teamIdxs: [6, 4],
      teamRoles: ['Security Lead', 'DevOps Engineer'],
      teamContributions: [70, 30],
    },
    {
      authorIdx: 7,
      title: 'SmartHome Hub — IoT Controller',
      description: 'Centralized IoT hub for managing smart home devices with voice control, automation rules, and energy monitoring. Compatible with 200+ device protocols.',
      techStack: ['Python', 'MQTT', 'React', 'InfluxDB', 'Raspberry Pi', 'TensorFlow Lite'],
      githubUrl: 'https://github.com/poojanair/smarthome-hub',
      demoUrl: 'https://smarthomehub.io',
      type: 'PERSONAL' as const,
      impactMetrics: { devicesConnected: 8900, automationRules: 34000, energySaved: '23%', users: 1200 },
      teamIdxs: [7],
      teamRoles: ['IoT Developer'],
      teamContributions: [100],
    },
    {
      authorIdx: 8,
      title: 'MetaVerse Campus — 3D Virtual University',
      description: 'Immersive 3D virtual campus experience built with WebGL and Three.js. Students can attend virtual lectures, visit labs, and interact in real-time.',
      techStack: ['Three.js', 'WebGL', 'Unity', 'WebRTC', 'Node.js', 'Socket.io'],
      githubUrl: 'https://github.com/sahilagarwal/metaverse-campus',
      demoUrl: 'https://metacampus.xyz',
      type: 'HACKATHON' as const,
      impactMetrics: { concurrentUsers: 450, universities: 8, lecturesHeld: 1200, awardsWon: 4 },
      teamIdxs: [8, 5],
      teamRoles: ['3D Developer', 'Frontend Developer'],
      teamContributions: [70, 30],
    },
    {
      authorIdx: 9,
      title: 'NexaCommerce — Headless E-commerce Engine',
      description: 'High-performance headless e-commerce platform with GraphQL API, multi-vendor support, real-time inventory management, and AI-powered product recommendations.',
      techStack: ['Next.js', 'GraphQL', 'PostgreSQL', 'Redis', 'AWS', 'Stripe'],
      githubUrl: 'https://github.com/divyakrishn/nexacommerce',
      demoUrl: 'https://nexacommerce.io',
      type: 'PERSONAL' as const,
      impactMetrics: { merchants: 89, gmv: '$1.2M', apiRequests: '5M/month', uptime: '99.97%' },
      teamIdxs: [9, 0],
      teamRoles: ['Full Stack Lead', 'Frontend Developer'],
      teamContributions: [70, 30],
    },
    {
      authorIdx: 10,
      title: 'LinguaBot — Multilingual AI Chatbot',
      description: 'Production-grade multilingual chatbot supporting 25 Indian languages with intent recognition and entity extraction. Deployed in 3 government service portals.',
      techStack: ['Python', 'HuggingFace', 'FastAPI', 'PostgreSQL', 'React', 'Docker'],
      githubUrl: 'https://github.com/amittiwari/linguabot',
      demoUrl: 'https://linguabot.ai',
      type: 'RESEARCH' as const,
      impactMetrics: { languages: 25, users: 890000, accuracy: '91.3%', governmentDeployments: 3 },
      teamIdxs: [10, 3, 13],
      teamRoles: ['NLP Lead', 'ML Engineer', 'Backend Developer'],
      teamContributions: [50, 30, 20],
    },
    {
      authorIdx: 11,
      title: 'Luminary — Portfolio Builder',
      description: 'Beautiful portfolio builder for developers and designers with drag-and-drop customization, animated templates, and one-click deployment.',
      techStack: ['Next.js', 'Framer Motion', 'Tailwind', 'PostgreSQL', 'Vercel'],
      githubUrl: 'https://github.com/nishapatel/luminary',
      demoUrl: 'https://luminary.build',
      type: 'PERSONAL' as const,
      impactMetrics: { portfoliosCreated: 12000, templates: 45, deployments: 8900, githubStars: 2300 },
      teamIdxs: [11],
      teamRoles: ['Frontend Developer'],
      teamContributions: [100],
    },
    {
      authorIdx: 12,
      title: 'StreamScale — Distributed Media Streaming',
      description: 'Distributed video streaming infrastructure with adaptive bitrate, CDN integration, and real-time analytics. Handles 100K concurrent streams with sub-second latency.',
      techStack: ['Go', 'Kafka', 'FFmpeg', 'React', 'PostgreSQL', 'Redis', 'K8s'],
      githubUrl: 'https://github.com/gauravpandey/streamscale',
      demoUrl: 'https://streamscale.tech',
      type: 'PERSONAL' as const,
      impactMetrics: { concurrentStreams: 100000, latency: '< 1s', uptime: '99.99%', bandwidthSaved: '34%' },
      teamIdxs: [12, 4],
      teamRoles: ['Backend Lead', 'DevOps Engineer'],
      teamContributions: [75, 25],
    },
    {
      authorIdx: 13,
      title: 'RetinaScan — Diabetic Retinopathy Detector',
      description: 'Deep learning system for early detection of diabetic retinopathy from fundus images with 97.8% accuracy. Being piloted in 5 hospitals.',
      techStack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'React', 'PostgreSQL'],
      githubUrl: 'https://github.com/tanvidesai/retinascan',
      demoUrl: 'https://retinascan.health',
      type: 'RESEARCH' as const,
      impactMetrics: { accuracy: '97.8%', imagesAnalyzed: 56000, hospitalsPilot: 5, papersCited: 12 },
      teamIdxs: [13, 3],
      teamRoles: ['Computer Vision Lead', 'Data Scientist'],
      teamContributions: [65, 35],
    },
    {
      authorIdx: 14,
      title: 'CampusConnect — Student Networking App',
      description: 'Student networking and resource-sharing platform connecting 50,000 students across 120 colleges. Features study groups, event management, and alumni mentorship.',
      techStack: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'AWS S3'],
      githubUrl: 'https://github.com/rahulbansal/campusconnect',
      demoUrl: 'https://campusconnect.in',
      type: 'TEAM' as const,
      impactMetrics: { users: 50000, colleges: 120, studyGroups: 4500, mentors: 890 },
      teamIdxs: [14, 17, 11],
      teamRoles: ['Mobile Lead', 'Backend Developer', 'Frontend Developer'],
      teamContributions: [50, 30, 20],
    },
  ]

  const projects = []
  for (const p of projectsData) {
    const project = await prisma.project.create({
      data: {
        authorId: students[p.authorIdx].id,
        title: p.title,
        description: p.description,
        techStack: p.techStack,
        githubUrl: p.githubUrl,
        demoUrl: p.demoUrl,
        type: p.type,
        impactMetrics: p.impactMetrics,
        screenshots: [
          `https://picsum.photos/seed/${p.title.replace(/\s+/g, '')}/1200/630`,
          `https://picsum.photos/seed/${p.title.replace(/\s+/g, '') + '2'}/1200/630`,
        ],
        moderationStatus: 'APPROVED',
        isPublic: true,
        views: Math.floor(Math.random() * 5000) + 100,
      },
    })

    // Add team members
    for (let i = 0; i < p.teamIdxs.length; i++) {
      await prisma.teamMember.upsert({
        where: { projectId_userId: { projectId: project.id, userId: students[p.teamIdxs[i]].id } },
        update: {},
        create: {
          projectId: project.id,
          userId: students[p.teamIdxs[i]].id,
          role: p.teamRoles[i],
          contribution: p.teamContributions[i],
        },
      })
    }

    projects.push(project)
  }

  // Ideas
  const ideasData = [
    {
      authorIdx: 0,
      title: 'AI-Powered Mental Health Companion',
      problem: 'College students face rising mental health challenges with insufficient access to counselors. Most universities have 1 counselor per 1500 students.',
      solution: 'An empathetic AI companion that provides 24/7 mental health support through CBT-based conversations, mood tracking, and guided meditation, with escalation protocols for serious cases.',
      targetUsers: 'College students aged 18-25 experiencing anxiety, stress, and depression',
      stage: 'PROTOTYPE' as const,
      status: 'OPEN' as const,
      collaborationNeeds: ['ML Engineer', 'Clinical Psychologist', 'Mobile Developer'],
      tags: ['Mental Health', 'AI', 'Healthcare', 'Mobile'],
    },
    {
      authorIdx: 3,
      title: 'Decentralized Research Paper Repository',
      problem: 'Academic research is locked behind expensive paywalls. Researchers in developing countries cannot access papers costing $30-50 each.',
      solution: 'A decentralized, blockchain-based repository for peer-reviewed research papers that incentivizes reviewers with tokens and ensures permanent, free access.',
      targetUsers: 'Researchers, academics, and students globally, especially in developing countries',
      stage: 'CONCEPT' as const,
      status: 'OPEN' as const,
      collaborationNeeds: ['Blockchain Developer', 'Academic Partnerships', 'Backend Developer'],
      tags: ['Blockchain', 'Education', 'Open Source', 'Research'],
    },
    {
      authorIdx: 5,
      title: 'Last-Mile Delivery Optimization for Rural India',
      problem: 'E-commerce last-mile delivery in rural India is inefficient and expensive due to poor road connectivity and lack of reliable address systems.',
      solution: 'A logistics optimization platform using what3words addressing, crowdsourced delivery, and ML-based route optimization for rural India.',
      targetUsers: 'Rural consumers, local delivery agents, e-commerce companies operating in tier-3 cities',
      stage: 'RESEARCH' as const,
      status: 'IN_PROGRESS' as const,
      collaborationNeeds: ['ML Engineer', 'Business Developer', 'Logistics Expert'],
      tags: ['Logistics', 'Rural Tech', 'ML', 'Social Impact'],
    },
    {
      authorIdx: 7,
      title: 'Smart Irrigation System for Small Farmers',
      problem: 'Small-scale farmers waste 40% of water due to inefficient irrigation, significantly impacting crop yield and increasing costs.',
      solution: 'Affordable IoT-based smart irrigation system using soil sensors, weather APIs, and ML models to automate irrigation with mobile control.',
      targetUsers: 'Small-scale farmers in India with 1-5 acres of land',
      stage: 'MVP' as const,
      status: 'OPEN' as const,
      collaborationNeeds: ['Hardware Engineer', 'Full Stack Developer', 'Agricultural Expert'],
      tags: ['AgriTech', 'IoT', 'Sustainability', 'Rural India'],
    },
    {
      authorIdx: 2,
      title: 'Peer-to-Peer Skill Exchange Platform',
      problem: 'Traditional education is expensive and outdated. Students have skills others need but can\'t afford to pay for lessons.',
      solution: 'A platform where students barter skills — trade guitar lessons for Python tutoring, exchange design help for public speaking coaching.',
      targetUsers: 'College students looking to learn skills without monetary exchange',
      stage: 'CONCEPT' as const,
      status: 'OPEN' as const,
      collaborationNeeds: ['Full Stack Developer', 'Product Designer', 'Community Manager'],
      tags: ['EdTech', 'Marketplace', 'Community', 'Skill Development'],
    },
    {
      authorIdx: 10,
      title: 'Accessible Tech for the Visually Impaired',
      problem: 'Existing screen readers are expensive and difficult to configure. 80% of visually impaired people in India cannot afford assistive technology.',
      solution: 'Open-source, AI-powered screen reader with natural language interaction, image description, and offline capabilities optimized for low-end Android devices.',
      targetUsers: 'Visually impaired individuals in India, especially in rural and semi-urban areas',
      stage: 'PROTOTYPE' as const,
      status: 'IN_PROGRESS' as const,
      collaborationNeeds: ['Accessibility Expert', 'Android Developer', 'NLP Engineer'],
      tags: ['Accessibility', 'AI', 'Social Impact', 'Open Source'],
    },
    {
      authorIdx: 4,
      title: 'Student Loan Crowdfunding Platform',
      problem: 'Many deserving students cannot access quality education due to high loan rejection rates and lack of collateral.',
      solution: 'A transparent crowdfunding platform where alumni and companies fund student education in exchange for income share agreements or mentorship commitments.',
      targetUsers: 'Meritorious students from economically weaker sections seeking education funding',
      stage: 'RESEARCH' as const,
      status: 'OPEN' as const,
      collaborationNeeds: ['FinTech Developer', 'Legal Expert', 'Financial Advisor'],
      tags: ['FinTech', 'Education', 'Social Impact', 'Crowdfunding'],
    },
    {
      authorIdx: 9,
      title: 'Carbon Footprint Tracker for Daily Commuters',
      problem: 'Individuals have no easy way to track and offset their carbon footprint from daily activities, making climate action abstract and inaccessible.',
      solution: 'Mobile app that automatically tracks carbon footprint from transportation using GPS and activity recognition, suggests greener alternatives, and enables micro-offsetting.',
      targetUsers: 'Urban millennials and Gen-Z interested in sustainability and climate action',
      stage: 'MVP' as const,
      status: 'IN_PROGRESS' as const,
      collaborationNeeds: ['Mobile Developer', 'Environmental Scientist', 'Partnership Manager'],
      tags: ['ClimaTech', 'Mobile', 'Sustainability', 'Social Good'],
    },
    {
      authorIdx: 12,
      title: 'Hyper-Local Emergency Response Network',
      problem: 'Emergency response times in Indian cities average 20+ minutes due to poor coordination. Minutes matter in cardiac events and accidents.',
      solution: 'Crowdsourced emergency response network connecting bystanders trained in first aid with emergency scenes before ambulances arrive.',
      targetUsers: 'Urban residents, first responders, hospitals in tier-1 and tier-2 cities',
      stage: 'PROTOTYPE' as const,
      status: 'OPEN' as const,
      collaborationNeeds: ['Mobile Developer', 'Backend Engineer', 'Healthcare Partner'],
      tags: ['HealthTech', 'Emergency Services', 'Social Impact', 'Mobile'],
    },
    {
      authorIdx: 15,
      title: 'AI-Powered Resume Optimizer',
      problem: '75% of resumes are filtered out by ATS before reaching a human recruiter, often rejecting qualified candidates due to formatting issues.',
      solution: 'AI tool that analyzes job descriptions and optimizes resumes for ATS parsing while maintaining readability, with industry-specific suggestions.',
      targetUsers: 'Fresh graduates and job seekers applying to corporate positions',
      stage: 'MVP' as const,
      status: 'IN_PROGRESS' as const,
      collaborationNeeds: ['NLP Engineer', 'Product Designer', 'Career Counselor'],
      tags: ['AI', 'Career', 'Productivity', 'Job Search'],
    },
  ]

  const ideas = []
  for (const idea of ideasData) {
    const created = await prisma.idea.create({
      data: {
        authorId: students[idea.authorIdx].id,
        title: idea.title,
        problem: idea.problem,
        solution: idea.solution,
        targetUsers: idea.targetUsers,
        stage: idea.stage,
        status: idea.status,
        collaborationNeeds: idea.collaborationNeeds,
        tags: idea.tags,
        isPublic: true,
        moderationStatus: 'APPROVED',
        views: Math.floor(Math.random() * 2000) + 50,
      },
    })
    ideas.push(created)
  }

  // Collaboration requests
  await prisma.collaborationRequest.createMany({
    data: [
      { fromUserId: students[1].id, toUserId: students[0].id, projectId: projects[0].id, type: 'APPLY', status: 'PENDING', message: 'I have 2 years of Flutter experience and would love to join EduSync!' },
      { fromUserId: students[0].id, toUserId: students[5].id, ideaId: ideas[0].id, type: 'INVITE', status: 'PENDING', message: 'Your frontend skills would be perfect for our mental health app UI.' },
      { fromUserId: students[3].id, toUserId: students[10].id, ideaId: ideas[1].id, type: 'APPLY', status: 'ACCEPTED', message: 'Blockchain + academic research is my passion. Would love to collaborate!' },
      { fromUserId: students[5].id, toUserId: students[2].id, projectId: projects[2].id, type: 'APPLY', status: 'REJECTED', message: 'Interested in contributing to the DeFi protocol UI.' },
    ],
  })

  // Recruiter saves and shortlists
  await prisma.recruiterSave.createMany({
    data: [
      { recruiterId: recruiters[0].id, targetType: 'PROFILE', targetId: students[0].id },
      { recruiterId: recruiters[0].id, targetType: 'PROFILE', targetId: students[3].id },
      { recruiterId: recruiters[0].id, targetType: 'PROJECT', targetId: projects[0].id, projectId: projects[0].id },
      { recruiterId: recruiters[1].id, targetType: 'PROFILE', targetId: students[2].id },
      { recruiterId: recruiters[1].id, targetType: 'PROFILE', targetId: students[5].id },
      { recruiterId: recruiters[2].id, targetType: 'PROFILE', targetId: students[8].id },
      { recruiterId: recruiters[3].id, targetType: 'PROJECT', targetId: projects[10].id, projectId: projects[10].id },
    ],
  })

  await prisma.shortlist.createMany({
    data: [
      { recruiterId: recruiters[0].id, studentId: students[0].id, notes: 'Strong full-stack + ML combo. EduSync project is impressive. Schedule interview.' },
      { recruiterId: recruiters[0].id, studentId: students[3].id, notes: 'CropSense shows real-world impact. Good research background.' },
      { recruiterId: recruiters[1].id, studentId: students[4].id, notes: 'CloudGuard is production-grade. Strong DevOps background.' },
      { recruiterId: recruiters[2].id, studentId: students[9].id, notes: 'NexaCommerce shows great product sense. Good fit for Stripe.' },
      { recruiterId: recruiters[4].id, studentId: students[18].id, notes: 'FinTech background perfect for our payments team.' },
    ],
  })

  // Outreach messages
  await prisma.outreach.createMany({
    data: [
      {
        recruiterId: recruiters[0].id,
        studentId: students[0].id,
        subject: 'Exciting Opportunity at Google — Software Engineering Intern',
        message: 'Hi Arjun! I came across your profile on IdeaForge and was really impressed by EduSync. Your combination of full-stack and ML skills is exactly what our Education team is looking for. Would you be interested in exploring an internship opportunity at Google this summer?',
        status: 'READ',
      },
      {
        recruiterId: recruiters[1].id,
        studentId: students[4].id,
        subject: 'CloudGuard is amazing — Let\'s talk!',
        message: 'Hey Karan! CloudGuard is one of the most impressive open-source projects I\'ve seen from a student. Microsoft is building out our cloud security team and I think you\'d be a fantastic fit. Let\'s schedule a quick chat?',
        status: 'REPLIED',
      },
      {
        recruiterId: recruiters[2].id,
        studentId: students[9].id,
        subject: 'Product Engineer Role at Stripe',
        message: 'Hi Divya! Your NexaCommerce project shows a deep understanding of payment infrastructure. Stripe is looking for product engineers who can think at scale. Would love to connect!',
        status: 'SENT',
      },
    ],
  })

  // Notifications
  const notifData = [
    { userId: students[0].id, type: 'PROFILE_VIEW' as const, title: 'Profile Viewed', body: 'A recruiter from Google viewed your profile.' },
    { userId: students[0].id, type: 'SHORTLISTED' as const, title: 'You\'ve been shortlisted!', body: 'Sarah Chen from Google added you to their shortlist.' },
    { userId: students[0].id, type: 'OUTREACH_RECEIVED' as const, title: 'New Message from Google', body: 'You received a message: "Exciting Opportunity at Google"' },
    { userId: students[0].id, type: 'TEAM_APPLY' as const, title: 'New Collaboration Request', body: 'Sneha Reddy applied to join EduSync as a mobile developer.' },
    { userId: students[1].id, type: 'TEAM_INVITE' as const, title: 'Team Invitation', body: 'Arjun Mehta invited you to collaborate on an idea.' },
    { userId: students[4].id, type: 'SHORTLISTED' as const, title: 'You\'ve been shortlisted!', body: 'Raj Patel from Microsoft shortlisted your profile.' },
    { userId: students[4].id, type: 'PROJECT_VIEW' as const, title: 'Project Trending', body: 'CloudGuard received 500 views this week!' },
    { userId: students[2].id, type: 'TEAM_REJECTED' as const, title: 'Collaboration Update', body: 'Your application to DeFi Lending Protocol was not accepted this time.' },
    { userId: students[3].id, type: 'TEAM_ACCEPTED' as const, title: 'Collaboration Accepted!', body: 'Your application to the decentralized research paper project was accepted!' },
  ]

  await prisma.notification.createMany({ data: notifData })

  // Profile views
  const profileViewData = students.slice(0, 5).flatMap((student, i) =>
    recruiters.slice(0, 3).map(recruiter => ({
      viewedId: student.id,
      viewerId: recruiter.id,
    }))
  )
  await prisma.profileView.createMany({ data: profileViewData, skipDuplicates: true })

  // Reports
  await prisma.report.createMany({
    data: [
      { reporterId: students[5].id, targetType: 'PROJECT', targetId: projects[2].id, reason: 'This project claims false metrics — the TVL number appears fabricated.', status: 'PENDING' },
      { reporterId: students[8].id, targetType: 'USER', targetId: students[0].id, reason: 'Spam collaboration requests being sent in bulk.', status: 'RESOLVED', adminNote: 'Investigated — no violation found. User warned.' },
    ],
  })

  // Update profile view counts
  for (let i = 0; i < students.length; i++) {
    await prisma.studentProfile.update({
      where: { userId: students[i].id },
      data: { profileViews: Math.floor(Math.random() * 1000) + 50 },
    })
  }

  console.log('✅ Seed completed!')
  console.log(`   👤 1 Admin, ${recruiters.length} Recruiters, ${students.length} Students`)
  console.log(`   📁 ${projects.length} Projects, 💡 ${ideas.length} Ideas`)
  console.log(`   🔔 ${notifData.length} Notifications, 📨 3 Outreach messages`)
  console.log('')
  console.log('Login credentials (all use password: password123):')
  console.log('  Admin:     admin@ideaforge.dev')
  console.log('  Recruiter: sarah@google.com')
  console.log('  Student:   arjun@student.iitb.ac.in')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
