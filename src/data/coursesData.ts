
export interface CoursePhase {
  phase: string;
  duration: string;
  topics: string[];
}

export interface Resource {
  name: string;
  url: string;
  type: string;
  platform?: string;
  price?: string;
}

export interface Certification {
  name: string;
  provider: string;
  level: string;
}

export interface CourseData {
  title: string;
  description: string;
  duration: string;
  level: string;
  rating: number;
  students: string;
  color: string;
  roadmap: CoursePhase[];
  freeResources: Resource[];
  paidResources: Resource[];
  certifications: Certification[];
  advancedSkills: string[];
  careerPaths: string[];
}

export const coursesData: Record<string, CourseData> = {
  "web-development": {
    title: "Web Development",
    description: "Master full-stack web development with modern frameworks and technologies",
    duration: "6-8 months",
    level: "Beginner to Advanced",
    rating: 4.8,
    students: "50K+",
    color: "from-blue-500 to-cyan-500",
    roadmap: [
      {
        phase: "Foundation",
        duration: "2-3 weeks",
        topics: [
          "HTML5 Fundamentals",
          "CSS3 & Responsive Design", 
          "JavaScript Basics",
          "DOM Manipulation",
          "Git & Version Control"
        ]
      },
      {
        phase: "Frontend Development",
        duration: "6-8 weeks",
        topics: [
          "Advanced JavaScript (ES6+)",
          "React.js Fundamentals",
          "State Management (Redux/Context)",
          "Component Libraries",
          "Frontend Testing"
        ]
      },
      {
        phase: "Backend Development", 
        duration: "6-8 weeks",
        topics: [
          "Node.js & Express.js",
          "Database Design (SQL/NoSQL)",
          "RESTful APIs",
          "Authentication & Authorization",
          "Server Deployment"
        ]
      },
      {
        phase: "Full-Stack Integration",
        duration: "4-6 weeks",
        topics: [
          "MERN/MEAN Stack",
          "Real-time Applications",
          "Performance Optimization",
          "Security Best Practices",
          "Production Deployment"
        ]
      }
    ],
    freeResources: [
      { name: "freeCodeCamp Web Development", url: "#", type: "Course" },
      { name: "MDN Web Docs", url: "#", type: "Documentation" },
      { name: "JavaScript.info", url: "#", type: "Tutorial" },
      { name: "React Official Tutorial", url: "#", type: "Tutorial" },
      { name: "Node.js Documentation", url: "#", type: "Documentation" }
    ],
    paidResources: [
      { name: "The Complete Web Developer Course", url: "#", type: "Course", platform: "Udemy", price: "$89" },
      { name: "Frontend Masters Subscription", url: "#", type: "Subscription", platform: "Frontend Masters", price: "$39/month" },
      { name: "Pluralsight Web Development Path", url: "#", type: "Course", platform: "Pluralsight", price: "$29/month" },
      { name: "The Odin Project Premium", url: "#", type: "Subscription", platform: "The Odin Project", price: "$15/month" }
    ],
    certifications: [
      { name: "AWS Certified Developer", provider: "Amazon", level: "Professional" },
      { name: "Google Cloud Professional", provider: "Google", level: "Professional" },
      { name: "Meta Frontend Developer", provider: "Meta", level: "Professional" },
      { name: "MongoDB Developer Certification", provider: "MongoDB", level: "Associate" }
    ],
    advancedSkills: [
      "Microservices Architecture",
      "GraphQL",
      "Progressive Web Apps (PWA)",
      "Serverless Computing",
      "Container Orchestration",
      "CI/CD Pipelines",
      "Performance Monitoring",
      "WebAssembly"
    ],
    careerPaths: [
      "Frontend Developer",
      "Backend Developer", 
      "Full-Stack Developer",
      "Software Engineer",
      "DevOps Engineer",
      "Technical Lead",
      "Solution Architect"
    ]
  },
  "data-science": {
    title: "Data Science & Analytics",
    description: "Extract insights from data using statistical methods and machine learning",
    duration: "8-10 months",
    level: "Intermediate",
    rating: 4.7,
    students: "42K+",
    color: "from-purple-500 to-pink-500",
    roadmap: [
      {
        phase: "Mathematics & Statistics",
        duration: "4-6 weeks",
        topics: [
          "Linear Algebra Fundamentals",
          "Statistics & Probability",
          "Calculus for Data Science",
          "Descriptive Statistics",
          "Hypothesis Testing"
        ]
      },
      {
        phase: "Programming & Tools",
        duration: "6-8 weeks",
        topics: [
          "Python Programming",
          "NumPy & Pandas",
          "Data Manipulation",
          "Jupyter Notebooks",
          "Git for Data Science"
        ]
      },
      {
        phase: "Data Analysis & Visualization",
        duration: "8-10 weeks",
        topics: [
          "Exploratory Data Analysis",
          "Matplotlib & Seaborn",
          "Plotly & Interactive Viz",
          "Statistical Analysis",
          "Data Cleaning Techniques"
        ]
      },
      {
        phase: "Machine Learning",
        duration: "10-12 weeks",
        topics: [
          "Supervised Learning",
          "Unsupervised Learning",
          "Model Evaluation",
          "Feature Engineering",
          "Advanced ML Algorithms"
        ]
      }
    ],
    freeResources: [
      { name: "Kaggle Learn", url: "#", type: "Course" },
      { name: "Python Data Science Handbook", url: "#", type: "Book" },
      { name: "Coursera Data Science", url: "#", type: "Course" },
      { name: "StatQuest YouTube", url: "#", type: "Video" }
    ],
    paidResources: [
      { name: "DataCamp Subscription", url: "#", type: "Subscription", platform: "DataCamp", price: "$35/month" },
      { name: "Udacity Data Science Nanodegree", url: "#", type: "Course", platform: "Udacity", price: "$399/month" }
    ],
    certifications: [
      { name: "IBM Data Science Professional", provider: "IBM", level: "Professional" },
      { name: "Google Data Analytics", provider: "Google", level: "Professional" },
      { name: "Microsoft Azure Data Scientist", provider: "Microsoft", level: "Associate" }
    ],
    advancedSkills: [
      "Deep Learning",
      "Natural Language Processing",
      "Computer Vision",
      "Big Data Technologies",
      "MLOps",
      "A/B Testing",
      "Time Series Analysis",
      "Recommender Systems"
    ],
    careerPaths: [
      "Data Scientist",
      "Data Analyst",
      "Machine Learning Engineer",
      "Business Intelligence Analyst",
      "Research Scientist",
      "Data Engineer",
      "Analytics Consultant"
    ]
  },
  "machine-learning": {
    title: "Machine Learning & AI",
    description: "Build intelligent systems using artificial intelligence and ML algorithms",
    duration: "10-12 months",
    level: "Advanced",
    rating: 4.9,
    students: "35K+",
    color: "from-green-500 to-emerald-500",
    roadmap: [
      {
        phase: "ML Fundamentals",
        duration: "6-8 weeks",
        topics: [
          "Introduction to AI/ML",
          "Types of Machine Learning",
          "Python for ML",
          "Mathematical Prerequisites",
          "Data Preprocessing"
        ]
      },
      {
        phase: "Core Algorithms",
        duration: "8-10 weeks",
        topics: [
          "Linear & Logistic Regression",
          "Decision Trees & Random Forest",
          "Support Vector Machines",
          "Clustering Algorithms",
          "Neural Networks Basics"
        ]
      },
      {
        phase: "Deep Learning",
        duration: "10-12 weeks",
        topics: [
          "Deep Neural Networks",
          "Convolutional Neural Networks",
          "Recurrent Neural Networks",
          "Transfer Learning",
          "Generative Models"
        ]
      },
      {
        phase: "Specialized AI",
        duration: "8-10 weeks",
        topics: [
          "Natural Language Processing",
          "Computer Vision",
          "Reinforcement Learning",
          "MLOps & Deployment",
          "AI Ethics & Bias"
        ]
      }
    ],
    freeResources: [
      { name: "Andrew Ng's ML Course", url: "#", type: "Course" },
      { name: "Fast.ai", url: "#", type: "Course" },
      { name: "Papers With Code", url: "#", type: "Research" },
      { name: "TensorFlow Tutorials", url: "#", type: "Tutorial" }
    ],
    paidResources: [
      { name: "DeepLearning.ai Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Udacity AI Nanodegree", url: "#", type: "Course", platform: "Udacity", price: "$399/month" }
    ],
    certifications: [
      { name: "TensorFlow Developer Certificate", provider: "Google", level: "Professional" },
      { name: "AWS Machine Learning Specialty", provider: "Amazon", level: "Specialty" },
      { name: "Azure AI Engineer", provider: "Microsoft", level: "Associate" }
    ],
    advancedSkills: [
      "Transformer Models",
      "Large Language Models",
      "Computer Vision",
      "Edge AI",
      "Federated Learning",
      "AutoML",
      "AI Model Optimization",
      "Quantum Machine Learning"
    ],
    careerPaths: [
      "Machine Learning Engineer",
      "AI Research Scientist",
      "Deep Learning Engineer",
      "Computer Vision Engineer",
      "NLP Engineer",
      "AI Product Manager",
      "ML Infrastructure Engineer"
    ]
  },
  "cybersecurity": {
    title: "Cybersecurity",
    description: "Protect systems and networks from digital threats and vulnerabilities",
    duration: "6-9 months",
    level: "Intermediate",
    rating: 4.6,
    students: "28K+",
    color: "from-red-500 to-orange-500",
    roadmap: [
      {
        phase: "Security Fundamentals",
        duration: "3-4 weeks",
        topics: [
          "Information Security Basics",
          "CIA Triad",
          "Risk Management",
          "Security Policies",
          "Compliance Frameworks"
        ]
      },
      {
        phase: "Network Security",
        duration: "6-8 weeks",
        topics: [
          "Network Protocols",
          "Firewall Configuration",
          "Intrusion Detection",
          "VPN Technologies",
          "Wireless Security"
        ]
      },
      {
        phase: "Ethical Hacking",
        duration: "8-10 weeks",
        topics: [
          "Penetration Testing",
          "Vulnerability Assessment",
          "Social Engineering",
          "Web Application Security",
          "Mobile Security"
        ]
      },
      {
        phase: "Advanced Security",
        duration: "6-8 weeks",
        topics: [
          "Incident Response",
          "Digital Forensics",
          "Malware Analysis",
          "Security Architecture",
          "Cloud Security"
        ]
      }
    ],
    freeResources: [
      { name: "Cybrary", url: "#", type: "Platform" },
      { name: "OWASP Top 10", url: "#", type: "Guide" },
      { name: "HackerOne University", url: "#", type: "Course" },
      { name: "SANS Reading Room", url: "#", type: "Research" }
    ],
    paidResources: [
      { name: "Offensive Security Training", url: "#", type: "Course", platform: "OffSec", price: "$1499" },
      { name: "SANS Training", url: "#", type: "Course", platform: "SANS", price: "$7000+" }
    ],
    certifications: [
      { name: "CISSP", provider: "ISC2", level: "Professional" },
      { name: "CEH", provider: "EC-Council", level: "Associate" },
      { name: "OSCP", provider: "Offensive Security", level: "Professional" },
      { name: "Security+", provider: "CompTIA", level: "Associate" }
    ],
    advancedSkills: [
      "Threat Hunting",
      "Zero Trust Architecture",
      "Cloud Security",
      "IoT Security",
      "AI/ML in Security",
      "Blockchain Security",
      "DevSecOps",
      "Security Automation"
    ],
    careerPaths: [
      "Security Analyst",
      "Ethical Hacker",
      "Security Engineer",
      "CISO",
      "Security Consultant",
      "Forensics Specialist",
      "Incident Response Specialist"
    ]
  },
  "mobile-development": {
    title: "Mobile App Development",
    description: "Create native and cross-platform mobile applications",
    duration: "5-7 months",
    level: "Beginner to Advanced",
    rating: 4.5,
    students: "38K+",
    color: "from-indigo-500 to-purple-500",
    roadmap: [
      {
        phase: "Mobile Fundamentals",
        duration: "2-3 weeks",
        topics: [
          "Mobile Development Overview",
          "Platform Differences (iOS vs Android)",
          "Mobile UI/UX Principles",
          "Development Environment Setup",
          "Version Control for Mobile"
        ]
      },
      {
        phase: "Cross-Platform Development",
        duration: "8-10 weeks",
        topics: [
          "React Native Fundamentals",
          "Flutter Development",
          "State Management",
          "Navigation Patterns",
          "Native Module Integration"
        ]
      },
      {
        phase: "Native Development",
        duration: "8-10 weeks",
        topics: [
          "Swift/iOS Development",
          "Kotlin/Android Development",
          "Platform-Specific APIs",
          "Performance Optimization",
          "Native UI Components"
        ]
      },
      {
        phase: "Advanced Topics",
        duration: "4-6 weeks",
        topics: [
          "App Store Deployment",
          "Mobile Backend Integration",
          "Push Notifications",
          "Mobile Security",
          "Analytics & Monitoring"
        ]
      }
    ],
    freeResources: [
      { name: "React Native Documentation", url: "#", type: "Documentation" },
      { name: "Flutter.dev", url: "#", type: "Documentation" },
      { name: "Android Developer Guides", url: "#", type: "Guide" },
      { name: "iOS Developer Documentation", url: "#", type: "Documentation" }
    ],
    paidResources: [
      { name: "The Complete React Native Course", url: "#", type: "Course", platform: "Udemy", price: "$94" },
      { name: "Flutter & Dart Course", url: "#", type: "Course", platform: "Udemy", price: "$84" }
    ],
    certifications: [
      { name: "Google Associate Android Developer", provider: "Google", level: "Associate" },
      { name: "iOS App Development with Swift", provider: "Apple", level: "Professional" },
      { name: "Flutter Certified Developer", provider: "Google", level: "Professional" }
    ],
    advancedSkills: [
      "AR/VR Development",
      "Mobile AI/ML",
      "Progressive Web Apps",
      "Mobile DevOps",
      "Wearable Development",
      "5G Applications",
      "Mobile Game Development",
      "Cross-Platform Architecture"
    ],
    careerPaths: [
      "Mobile App Developer",
      "iOS Developer",
      "Android Developer",
      "React Native Developer",
      "Flutter Developer",
      "Mobile UI/UX Designer",
      "Mobile Product Manager"
    ]
  },
  "cloud-computing": {
    title: "Cloud Computing",
    description: "Design and manage scalable cloud infrastructure and services",
    duration: "7-9 months",
    level: "Intermediate",
    rating: 4.8,
    students: "45K+",
    color: "from-teal-500 to-cyan-500",
    roadmap: [
      {
        phase: "Cloud Fundamentals",
        duration: "3-4 weeks",
        topics: [
          "Cloud Computing Concepts",
          "Service Models (IaaS, PaaS, SaaS)",
          "Deployment Models",
          "Cloud Security Basics",
          "Cost Management"
        ]
      },
      {
        phase: "Core Cloud Services",
        duration: "8-10 weeks",
        topics: [
          "Virtual Machines & Compute",
          "Storage Solutions",
          "Networking in Cloud",
          "Database Services",
          "Identity & Access Management"
        ]
      },
      {
        phase: "Advanced Cloud Architecture",
        duration: "8-10 weeks",
        topics: [
          "Microservices Architecture",
          "Serverless Computing",
          "Container Orchestration",
          "API Gateway & Management",
          "Cloud Migration Strategies"
        ]
      },
      {
        phase: "DevOps & Automation",
        duration: "6-8 weeks",
        topics: [
          "Infrastructure as Code",
          "CI/CD Pipelines",
          "Monitoring & Logging",
          "Auto-scaling",
          "Disaster Recovery"
        ]
      }
    ],
    freeResources: [
      { name: "AWS Free Tier", url: "#", type: "Platform" },
      { name: "Azure Learning Path", url: "#", type: "Course" },
      { name: "Google Cloud Training", url: "#", type: "Course" },
      { name: "Cloud Architecture Center", url: "#", type: "Documentation" }
    ],
    paidResources: [
      { name: "AWS Certified Solutions Architect", url: "#", type: "Course", platform: "AWS", price: "$150" },
      { name: "A Cloud Guru Subscription", url: "#", type: "Subscription", platform: "A Cloud Guru", price: "$35/month" }
    ],
    certifications: [
      { name: "AWS Solutions Architect", provider: "Amazon", level: "Professional" },
      { name: "Azure Solutions Architect Expert", provider: "Microsoft", level: "Expert" },
      { name: "Google Cloud Professional", provider: "Google", level: "Professional" },
      { name: "Kubernetes Administrator", provider: "CNCF", level: "Professional" }
    ],
    advancedSkills: [
      "Multi-Cloud Strategy",
      "Edge Computing",
      "Cloud Native Development",
      "Service Mesh",
      "GitOps",
      "Cloud Cost Optimization",
      "Hybrid Cloud",
      "Cloud AI/ML Services"
    ],
    careerPaths: [
      "Cloud Architect",
      "DevOps Engineer",
      "Site Reliability Engineer",
      "Cloud Security Engineer",
      "Platform Engineer",
      "Cloud Consultant",
      "Infrastructure Engineer"
    ]
  },
  "blockchain": {
    title: "Blockchain Development",
    description: "Build decentralized applications and smart contracts",
    duration: "6-8 months",
    level: "Advanced",
    rating: 4.4,
    students: "22K+",
    color: "from-yellow-500 to-orange-500",
    roadmap: [
      {
        phase: "Blockchain Fundamentals",
        duration: "3-4 weeks",
        topics: [
          "Blockchain Concepts",
          "Cryptography Basics",
          "Consensus Mechanisms",
          "Bitcoin & Cryptocurrency",
          "Distributed Systems"
        ]
      },
      {
        phase: "Ethereum & Smart Contracts",
        duration: "8-10 weeks",
        topics: [
          "Ethereum Ecosystem",
          "Solidity Programming",
          "Smart Contract Development",
          "Web3.js & Ethers.js",
          "Testing & Deployment"
        ]
      },
      {
        phase: "DApp Development",
        duration: "8-10 weeks",
        topics: [
          "Frontend Integration",
          "IPFS & Decentralized Storage",
          "Wallet Integration",
          "DeFi Protocols",
          "NFT Development"
        ]
      },
      {
        phase: "Advanced Blockchain",
        duration: "4-6 weeks",
        topics: [
          "Layer 2 Solutions",
          "Cross-chain Development",
          "Blockchain Security",
          "Tokenomics",
          "Enterprise Blockchain"
        ]
      }
    ],
    freeResources: [
      { name: "Ethereum.org", url: "#", type: "Documentation" },
      { name: "Solidity by Example", url: "#", type: "Tutorial" },
      { name: "Web3 University", url: "#", type: "Course" },
      { name: "OpenZeppelin Docs", url: "#", type: "Documentation" }
    ],
    paidResources: [
      { name: "ConsenSys Academy", url: "#", type: "Course", platform: "ConsenSys", price: "$995" },
      { name: "Blockchain Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" }
    ],
    certifications: [
      { name: "Certified Blockchain Developer", provider: "CBA", level: "Professional" },
      { name: "Ethereum Developer Certification", provider: "ConsenSys", level: "Professional" },
      { name: "Hyperledger Fabric Certified", provider: "Linux Foundation", level: "Professional" }
    ],
    advancedSkills: [
      "DeFi Protocol Development",
      "DAO Development",
      "Layer 2 Scaling",
      "MEV & Flash Loans",
      "Blockchain Interoperability",
      "Zero-Knowledge Proofs",
      "Blockchain Analytics",
      "Regulatory Compliance"
    ],
    careerPaths: [
      "Blockchain Developer",
      "Smart Contract Developer",
      "DeFi Developer",
      "Blockchain Architect",
      "Crypto Product Manager",
      "Blockchain Consultant",
      "Web3 Developer"
    ]
  },
  "game-development": {
    title: "Game Development",
    description: "Create engaging games for various platforms and devices",
    duration: "8-10 months",
    level: "Intermediate",
    rating: 4.6,
    students: "31K+",
    color: "from-pink-500 to-rose-500",
    roadmap: [
      {
        phase: "Game Development Basics",
        duration: "3-4 weeks",
        topics: [
          "Game Design Principles",
          "Game Engines Overview",
          "Programming for Games",
          "Math for Game Development",
          "Game Development Pipeline"
        ]
      },
      {
        phase: "Unity Development",
        duration: "8-10 weeks",
        topics: [
          "Unity Editor & Interface",
          "C# for Unity",
          "GameObject & Components",
          "Physics & Collisions",
          "Animation Systems"
        ]
      },
      {
        phase: "Advanced Game Systems",
        duration: "8-10 weeks",
        topics: [
          "AI & Pathfinding",
          "Multiplayer Networking",
          "Performance Optimization",
          "Audio Integration",
          "Platform-Specific Development"
        ]
      },
      {
        phase: "Game Publishing",
        duration: "4-6 weeks",
        topics: [
          "Game Testing & QA",
          "Publishing Strategies",
          "Marketing for Games",
          "Analytics & Monetization",
          "Post-Launch Support"
        ]
      }
    ],
    freeResources: [
      { name: "Unity Learn", url: "#", type: "Platform" },
      { name: "Unreal Engine Documentation", url: "#", type: "Documentation" },
      { name: "Godot Tutorials", url: "#", type: "Tutorial" },
      { name: "Game Development Patterns", url: "#", type: "Book" }
    ],
    paidResources: [
      { name: "Complete Unity Developer", url: "#", type: "Course", platform: "Udemy", price: "$94" },
      { name: "Unreal Engine Masterclass", url: "#", type: "Course", platform: "Udemy", price: "$84" }
    ],
    certifications: [
      { name: "Unity Certified Developer", provider: "Unity", level: "Professional" },
      { name: "Unreal Engine Certification", provider: "Epic Games", level: "Professional" },
      { name: "C# Programming Certification", provider: "Microsoft", level: "Associate" }
    ],
    advancedSkills: [
      "VR/AR Game Development",
      "Mobile Game Optimization",
      "Procedural Generation",
      "Shader Programming",
      "Game Engine Development",
      "Machine Learning in Games",
      "Blockchain Gaming",
      "Cross-Platform Development"
    ],
    careerPaths: [
      "Game Developer",
      "Game Designer",
      "Technical Artist",
      "Game Producer",
      "QA Tester",
      "Game Audio Engineer",
      "Indie Game Developer"
    ]
  },
  "devops": {
    title: "DevOps Engineering",
    description: "Streamline development and operations with automation and CI/CD",
    duration: "6-8 months",
    level: "Intermediate",
    rating: 4.7,
    students: "41K+",
    color: "from-blue-600 to-indigo-600",
    roadmap: [
      {
        phase: "DevOps Fundamentals",
        duration: "3-4 weeks",
        topics: [
          "DevOps Culture & Principles",
          "Linux System Administration",
          "Networking Basics",
          "Version Control (Git)",
          "Agile & Scrum Methodologies"
        ]
      },
      {
        phase: "CI/CD & Automation",
        duration: "6-8 weeks",
        topics: [
          "Jenkins & Build Automation",
          "GitLab CI/CD",
          "Docker Containerization",
          "Configuration Management",
          "Testing Automation"
        ]
      },
      {
        phase: "Infrastructure & Orchestration",
        duration: "8-10 weeks",
        topics: [
          "Kubernetes Orchestration",
          "Infrastructure as Code",
          "Terraform & Ansible",
          "Cloud Platforms",
          "Service Mesh"
        ]
      },
      {
        phase: "Monitoring & Security",
        duration: "4-6 weeks",
        topics: [
          "Monitoring & Alerting",
          "Log Management",
          "Security Best Practices",
          "Performance Optimization",
          "Incident Management"
        ]
      }
    ],
    freeResources: [
      { name: "Docker Official Tutorial", url: "#", type: "Tutorial" },
      { name: "Kubernetes Documentation", url: "#", type: "Documentation" },
      { name: "Jenkins User Handbook", url: "#", type: "Guide" },
      { name: "DevOps Roadmap", url: "#", type: "Roadmap" }
    ],
    paidResources: [
      { name: "DevOps Engineer Bootcamp", url: "#", type: "Course", platform: "Udemy", price: "$89" },
      { name: "Linux Academy DevOps", url: "#", type: "Course", platform: "A Cloud Guru", price: "$35/month" }
    ],
    certifications: [
      { name: "Docker Certified Associate", provider: "Docker", level: "Associate" },
      { name: "Kubernetes Administrator", provider: "CNCF", level: "Professional" },
      { name: "Jenkins Engineer", provider: "CloudBees", level: "Professional" },
      { name: "Terraform Associate", provider: "HashiCorp", level: "Associate" }
    ],
    advancedSkills: [
      "GitOps",
      "Chaos Engineering",
      "Site Reliability Engineering",
      "Platform Engineering",
      "Multi-Cloud Management",
      "Security Automation",
      "AI/ML Ops",
      "Edge Computing"
    ],
    careerPaths: [
      "DevOps Engineer",
      "Site Reliability Engineer",
      "Platform Engineer",
      "Build Engineer",
      "Release Manager",
      "Infrastructure Engineer",
      "Cloud Engineer"
    ]
  },
  "ui-ux-design": {
    title: "UI/UX Design",
    description: "Design user-centered interfaces and experiences",
    duration: "4-6 months",
    level: "Beginner to Intermediate",
    rating: 4.5,
    students: "33K+",
    color: "from-violet-500 to-purple-500",
    roadmap: [
      {
        phase: "Design Fundamentals",
        duration: "2-3 weeks",
        topics: [
          "Design Thinking Process",
          "User Research Methods",
          "Information Architecture",
          "Design Principles",
          "Color Theory & Typography"
        ]
      },
      {
        phase: "UX Design",
        duration: "6-8 weeks",
        topics: [
          "User Personas & Journey Maps",
          "Wireframing & Prototyping",
          "Usability Testing",
          "Interaction Design",
          "Accessibility Standards"
        ]
      },
      {
        phase: "UI Design",
        duration: "6-8 weeks",
        topics: [
          "Visual Design Principles",
          "Design Systems",
          "Responsive Design",
          "Mobile-First Design",
          "Micro-interactions"
        ]
      },
      {
        phase: "Tools & Portfolio",
        duration: "3-4 weeks",
        topics: [
          "Figma Mastery",
          "Adobe Creative Suite",
          "Sketch & InVision",
          "Portfolio Development",
          "Client Presentation Skills"
        ]
      }
    ],
    freeResources: [
      { name: "Figma Academy", url: "#", type: "Course" },
      { name: "Google UX Design Course", url: "#", type: "Course" },
      { name: "Adobe XD Tutorials", url: "#", type: "Tutorial" },
      { name: "UX Mastery Blog", url: "#", type: "Blog" }
    ],
    paidResources: [
      { name: "UX/UI Design Bootcamp", url: "#", type: "Course", platform: "Udemy", price: "$94" },
      { name: "Interaction Design Foundation", url: "#", type: "Subscription", platform: "IxDF", price: "$16/month" }
    ],
    certifications: [
      { name: "Google UX Design Certificate", provider: "Google", level: "Professional" },
      { name: "Adobe Certified Expert", provider: "Adobe", level: "Expert" },
      { name: "Figma Certification", provider: "Figma", level: "Professional" },
      { name: "Nielsen Norman UX Certificate", provider: "NN/g", level: "Professional" }
    ],
    advancedSkills: [
      "VR/AR Interface Design",
      "Voice User Interface",
      "Design Systems Leadership",
      "Data-Driven Design",
      "Service Design",
      "Design Operations",
      "Inclusive Design",
      "Design Strategy"
    ],
    careerPaths: [
      "UX Designer",
      "UI Designer",
      "Product Designer",
      "Design System Designer",
      "UX Researcher",
      "Design Manager",
      "Creative Director"
    ]
  },
  "software-engineering": {
    title: "Software Engineering",
    description: "Build robust, scalable software systems and applications",
    duration: "8-12 months",
    level: "Intermediate to Advanced",
    rating: 4.8,
    students: "55K+",
    color: "from-slate-600 to-gray-600",
    roadmap: [
      {
        phase: "Programming Fundamentals",
        duration: "4-6 weeks",
        topics: [
          "Programming Languages (Java/Python/C++)",
          "Data Structures & Algorithms",
          "Object-Oriented Programming",
          "Problem Solving Techniques",
          "Code Quality & Standards"
        ]
      },
      {
        phase: "Software Design",
        duration: "6-8 weeks",
        topics: [
          "Software Design Patterns",
          "System Architecture",
          "Database Design",
          "API Design",
          "Software Requirements"
        ]
      },
      {
        phase: "Development Practices",
        duration: "8-10 weeks",
        topics: [
          "Version Control (Git)",
          "Testing Strategies",
          "Code Review Process",
          "Debugging Techniques",
          "Performance Optimization"
        ]
      },
      {
        phase: "Advanced Engineering",
        duration: "6-8 weeks",
        topics: [
          "Scalability & Reliability",
          "Security Best Practices",
          "DevOps Integration",
          "Monitoring & Logging",
          "Technical Leadership"
        ]
      }
    ],
    freeResources: [
      { name: "Clean Code by Robert Martin", url: "#", type: "Book" },
      { name: "System Design Primer", url: "#", type: "Guide" },
      { name: "LeetCode Practice", url: "#", type: "Platform" },
      { name: "Software Engineering Blogs", url: "#", type: "Blog" }
    ],
    paidResources: [
      { name: "Software Engineering Fundamentals", url: "#", type: "Course", platform: "Pluralsight", price: "$29/month" },
      { name: "System Design Interview Course", url: "#", type: "Course", platform: "Educative", price: "$79" }
    ],
    certifications: [
      { name: "Oracle Java Certification", provider: "Oracle", level: "Professional" },
      { name: "AWS Developer Associate", provider: "Amazon", level: "Associate" },
      { name: "Microsoft Certified Developer", provider: "Microsoft", level: "Associate" },
      { name: "Google Cloud Developer", provider: "Google", level: "Professional" }
    ],
    advancedSkills: [
      "Distributed Systems",
      "Microservices Architecture",
      "Event-Driven Architecture",
      "Performance Engineering",
      "Security Engineering",
      "Technical Writing",
      "Mentoring & Leadership",
      "Product Engineering"
    ],
    careerPaths: [
      "Software Engineer",
      "Senior Software Engineer",
      "Technical Lead",
      "Software Architect",
      "Engineering Manager",
      "Principal Engineer",
      "CTO"
    ]
  },
  "database-administration": {
    title: "Database Administration",
    description: "Manage and optimize database systems for performance and reliability",
    duration: "5-7 months",
    level: "Intermediate",
    rating: 4.4,
    students: "26K+",
    color: "from-emerald-500 to-teal-500",
    roadmap: [
      {
        phase: "Database Fundamentals",
        duration: "3-4 weeks",
        topics: [
          "Database Concepts & Types",
          "Relational Database Theory",
          "SQL Fundamentals",
          "Database Design Principles",
          "Normalization & ERD"
        ]
      },
      {
        phase: "Database Administration",
        duration: "6-8 weeks",
        topics: [
          "Installation & Configuration",
          "User Management & Security",
          "Backup & Recovery",
          "Performance Monitoring",
          "Maintenance Procedures"
        ]
      },
      {
        phase: "Advanced Topics",
        duration: "6-8 weeks",
        topics: [
          "Query Optimization",
          "Index Management",
          "Replication & Clustering",
          "Data Warehousing",
          "NoSQL Databases"
        ]
      },
      {
        phase: "Specialized Skills",
        duration: "4-6 weeks",
        topics: [
          "Cloud Databases",
          "Big Data Technologies",
          "Database Migration",
          "Disaster Recovery",
          "Compliance & Auditing"
        ]
      }
    ],
    freeResources: [
      { name: "PostgreSQL Tutorial", url: "#", type: "Tutorial" },
      { name: "MySQL Documentation", url: "#", type: "Documentation" },
      { name: "MongoDB University", url: "#", type: "Course" },
      { name: "SQL Practice", url: "#", type: "Platform" }
    ],
    paidResources: [
      { name: "Oracle Database Administration", url: "#", type: "Course", platform: "Oracle University", price: "$4000" },
      { name: "Microsoft SQL Server Training", url: "#", type: "Course", platform: "Microsoft", price: "$2000" }
    ],
    certifications: [
      { name: "Oracle Database Administrator", provider: "Oracle", level: "Professional" },
      { name: "Microsoft SQL Server DBA", provider: "Microsoft", level: "Expert" },
      { name: "MongoDB Certified DBA", provider: "MongoDB", level: "Professional" },
      { name: "AWS Database Specialty", provider: "Amazon", level: "Specialty" }
    ],
    advancedSkills: [
      "Database Security",
      "Performance Tuning",
      "High Availability",
      "Data Analytics",
      "Cloud Migration",
      "Automation Scripts",
      "Capacity Planning",
      "Data Governance"
    ],
    careerPaths: [
      "Database Administrator",
      "Database Developer",
      "Data Architect",
      "Database Analyst",
      "Senior DBA",
      "Database Manager",
      "Data Engineer"
    ]
  },
  "quantum-computing": {
    title: "Quantum Computing",
    description: "Explore the future of computing with quantum mechanics and algorithms",
    duration: "10-14 months",
    level: "Advanced",
    rating: 4.3,
    students: "12K+",
    color: "from-purple-600 to-indigo-600",
    roadmap: [
      {
        phase: "Mathematical Foundations",
        duration: "6-8 weeks",
        topics: [
          "Linear Algebra & Complex Numbers",
          "Quantum Mechanics Basics",
          "Probability Theory",
          "Vector Spaces & Matrices",
          "Mathematical Notation"
        ]
      },
      {
        phase: "Quantum Fundamentals",
        duration: "8-10 weeks",
        topics: [
          "Qubits & Quantum States",
          "Quantum Gates & Circuits",
          "Quantum Entanglement",
          "Quantum Superposition",
          "Measurement & Observation"
        ]
      },
      {
        phase: "Quantum Algorithms",
        duration: "10-12 weeks",
        topics: [
          "Quantum Fourier Transform",
          "Shor's Algorithm",
          "Grover's Algorithm",
          "Quantum Error Correction",
          "Variational Quantum Algorithms"
        ]
      },
      {
        phase: "Quantum Programming",
        duration: "8-10 weeks",
        topics: [
          "Qiskit Programming",
          "Cirq & PennyLane",
          "Quantum Hardware",
          "NISQ Applications",
          "Quantum Machine Learning"
        ]
      }
    ],
    freeResources: [
      { name: "IBM Qiskit Textbook", url: "#", type: "Book" },
      { name: "Microsoft Quantum Development Kit", url: "#", type: "Platform" },
      { name: "Quantum Computing: An Applied Approach", url: "#", type: "Course" },
      { name: "Quantum Country", url: "#", type: "Interactive" }
    ],
    paidResources: [
      { name: "Quantum Computing Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Quantum Computing Bootcamp", url: "#", type: "Course", platform: "Udemy", price: "$149" }
    ],
    certifications: [
      { name: "IBM Quantum Developer", provider: "IBM", level: "Professional" },
      { name: "Microsoft Quantum Development", provider: "Microsoft", level: "Associate" },
      { name: "Google Quantum Certification", provider: "Google", level: "Professional" }
    ],
    advancedSkills: [
      "Quantum Error Correction",
      "Quantum Cryptography",
      "Quantum Simulation",
      "Quantum Optimization",
      "Quantum Chemistry",
      "Quantum Finance",
      "Quantum Neural Networks",
      "Quantum Hardware Design"
    ],
    careerPaths: [
      "Quantum Research Scientist",
      "Quantum Software Engineer",
      "Quantum Algorithm Developer",
      "Quantum Hardware Engineer",
      "Quantum Consultant",
      "Quantum Product Manager",
      "Academic Researcher"
    ]
  },
  "robotics-engineering": {
    title: "Robotics Engineering",
    description: "Design and build intelligent robotic systems and autonomous machines",
    duration: "9-12 months",
    level: "Advanced",
    rating: 4.6,
    students: "18K+",
    color: "from-orange-500 to-red-500",
    roadmap: [
      {
        phase: "Engineering Fundamentals",
        duration: "4-6 weeks",
        topics: [
          "Mechanical Engineering Basics",
          "Electrical Engineering Fundamentals",
          "Control Systems Theory",
          "Mathematics for Robotics",
          "Physics & Dynamics"
        ]
      },
      {
        phase: "Programming & Algorithms",
        duration: "6-8 weeks",
        topics: [
          "C++ for Robotics",
          "Python for Automation",
          "ROS (Robot Operating System)",
          "Path Planning Algorithms",
          "Computer Vision Basics"
        ]
      },
      {
        phase: "Mechanical Design",
        duration: "8-10 weeks",
        topics: [
          "CAD Design & Modeling",
          "Actuators & Sensors",
          "Kinematics & Dynamics",
          "Materials Selection",
          "3D Printing & Manufacturing"
        ]
      },
      {
        phase: "Advanced Systems",
        duration: "10-12 weeks",
        topics: [
          "Machine Learning for Robotics",
          "Autonomous Navigation",
          "Human-Robot Interaction",
          "Swarm Robotics",
          "Industrial Automation"
        ]
      }
    ],
    freeResources: [
      { name: "ROS Tutorials", url: "#", type: "Tutorial" },
      { name: "MIT OpenCourseWare Robotics", url: "#", type: "Course" },
      { name: "Arduino Project Hub", url: "#", type: "Platform" },
      { name: "Robotics System Toolbox", url: "#", type: "Documentation" }
    ],
    paidResources: [
      { name: "Robotics Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Advanced Robotics Course", url: "#", type: "Course", platform: "edX", price: "$99" }
    ],
    certifications: [
      { name: "Certified Robotics Engineer", provider: "IEEE", level: "Professional" },
      { name: "Industrial Automation Certification", provider: "Siemens", level: "Professional" },
      { name: "ROS Developer Certification", provider: "Open Robotics", level: "Associate" }
    ],
    advancedSkills: [
      "Autonomous Vehicles",
      "Medical Robotics",
      "Space Robotics",
      "Underwater Robotics",
      "Soft Robotics",
      "Bio-inspired Robotics",
      "Collaborative Robots",
      "Robotic Process Automation"
    ],
    careerPaths: [
      "Robotics Engineer",
      "Automation Engineer",
      "Control Systems Engineer",
      "Robotics Researcher",
      "Field Service Engineer",
      "Robotics Product Manager",
      "Systems Integration Engineer"
    ]
  },
  "digital-marketing": {
    title: "Digital Marketing",
    description: "Master online marketing strategies and digital customer engagement",
    duration: "4-6 months",
    level: "Beginner to Intermediate",
    rating: 4.4,
    students: "67K+",
    color: "from-green-400 to-blue-500",
    roadmap: [
      {
        phase: "Marketing Fundamentals",
        duration: "2-3 weeks",
        topics: [
          "Digital Marketing Overview",
          "Consumer Behavior",
          "Marketing Strategy",
          "Brand Management",
          "Market Research"
        ]
      },
      {
        phase: "Content & Social Media",
        duration: "6-8 weeks",
        topics: [
          "Content Marketing Strategy",
          "Social Media Marketing",
          "Influencer Marketing",
          "Video Marketing",
          "Community Management"
        ]
      },
      {
        phase: "Paid Advertising",
        duration: "6-8 weeks",
        topics: [
          "Google Ads & PPC",
          "Facebook & Instagram Ads",
          "Display Advertising",
          "Retargeting Campaigns",
          "Attribution Modeling"
        ]
      },
      {
        phase: "Analytics & Optimization",
        duration: "4-6 weeks",
        topics: [
          "Google Analytics",
          "Conversion Rate Optimization",
          "A/B Testing",
          "Marketing Automation",
          "ROI Analysis"
        ]
      }
    ],
    freeResources: [
      { name: "Google Digital Marketing Course", url: "#", type: "Course" },
      { name: "HubSpot Academy", url: "#", type: "Platform" },
      { name: "Facebook Blueprint", url: "#", type: "Course" },
      { name: "Moz SEO Learning Center", url: "#", type: "Guide" }
    ],
    paidResources: [
      { name: "Digital Marketing Specialization", url: "#", type: "Course", platform: "Coursera", price: "$39/month" },
      { name: "Advanced Digital Marketing", url: "#", type: "Course", platform: "Udemy", price: "$79" }
    ],
    certifications: [
      { name: "Google Ads Certification", provider: "Google", level: "Professional" },
      { name: "Facebook Blueprint Certification", provider: "Meta", level: "Professional" },
      { name: "HubSpot Content Marketing", provider: "HubSpot", level: "Associate" },
      { name: "Google Analytics Certification", provider: "Google", level: "Professional" }
    ],
    advancedSkills: [
      "Marketing Automation",
      "Customer Journey Mapping",
      "Personalization",
      "Voice Search Optimization",
      "AI in Marketing",
      "Omnichannel Marketing",
      "Growth Hacking",
      "Conversion Optimization"
    ],
    careerPaths: [
      "Digital Marketing Manager",
      "Social Media Manager",
      "Content Marketing Manager",
      "PPC Specialist",
      "SEO Specialist",
      "Marketing Analyst",
      "Growth Marketing Manager"
    ]
  },
  "product-management": {
    title: "Product Management",
    description: "Lead product strategy and drive successful product development",
    duration: "5-7 months",
    level: "Intermediate",
    rating: 4.5,
    students: "43K+",
    color: "from-amber-500 to-orange-500",
    roadmap: [
      {
        phase: "Product Strategy",
        duration: "3-4 weeks",
        topics: [
          "Product Vision & Strategy",
          "Market Research",
          "Competitive Analysis",
          "Business Model Canvas",
          "Product-Market Fit"
        ]
      },
      {
        phase: "User Research & Design",
        duration: "5-6 weeks",
        topics: [
          "User Research Methods",
          "Persona Development",
          "User Journey Mapping",
          "Design Thinking",
          "Prototyping & Testing"
        ]
      },
      {
        phase: "Development & Execution",
        duration: "6-8 weeks",
        topics: [
          "Agile & Scrum Methodologies",
          "Roadmap Planning",
          "Feature Prioritization",
          "Technical Requirements",
          "Sprint Planning"
        ]
      },
      {
        phase: "Launch & Growth",
        duration: "4-6 weeks",
        topics: [
          "Go-to-Market Strategy",
          "Product Analytics",
          "A/B Testing",
          "Growth Metrics",
          "Product Optimization"
        ]
      }
    ],
    freeResources: [
      { name: "Product School Resources", url: "#", type: "Platform" },
      { name: "Mind the Product", url: "#", type: "Community" },
      { name: "Product Hunt Maker Course", url: "#", type: "Course" },
      { name: "Lean Startup Methodology", url: "#", type: "Framework" }
    ],
    paidResources: [
      { name: "Product Management Certificate", url: "#", type: "Course", platform: "UC Berkeley", price: "$2500" },
      { name: "Product Management Course", url: "#", type: "Course", platform: "Udacity", price: "$399/month" }
    ],
    certifications: [
      { name: "Certified Product Manager", provider: "Product School", level: "Professional" },
      { name: "Agile Certified Product Manager", provider: "Agile Alliance", level: "Professional" },
      { name: "Google Product Management", provider: "Google", level: "Certificate" }
    ],
    advancedSkills: [
      "Data-Driven Decision Making",
      "Product Led Growth",
      "Platform Strategy",
      "API Product Management",
      "B2B Product Strategy",
      "AI Product Management",
      "International Expansion",
      "Product Portfolio Management"
    ],
    careerPaths: [
      "Product Manager",
      "Senior Product Manager",
      "Principal Product Manager",
      "Director of Product",
      "VP of Product",
      "Chief Product Officer",
      "Product Consultant"
    ]
  },
  "fintech": {
    title: "Financial Technology (FinTech)",
    description: "Innovate in financial services with technology solutions",
    duration: "7-9 months",
    level: "Intermediate to Advanced",
    rating: 4.6,
    students: "29K+",
    color: "from-emerald-600 to-teal-600",
    roadmap: [
      {
        phase: "Financial Fundamentals",
        duration: "4-6 weeks",
        topics: [
          "Financial Markets Overview",
          "Banking & Payment Systems",
          "Investment Principles",
          "Risk Management",
          "Regulatory Compliance"
        ]
      },
      {
        phase: "Technology Stack",
        duration: "6-8 weeks",
        topics: [
          "API Development",
          "Database Security",
          "Cloud Infrastructure",
          "Microservices Architecture",
          "Real-time Processing"
        ]
      },
      {
        phase: "Financial Applications",
        duration: "8-10 weeks",
        topics: [
          "Payment Processing",
          "Digital Wallets",
          "Cryptocurrency & Blockchain",
          "Robo-Advisors",
          "Algorithmic Trading"
        ]
      },
      {
        phase: "Advanced FinTech",
        duration: "6-8 weeks",
        topics: [
          "RegTech Solutions",
          "InsurTech Applications",
          "Open Banking",
          "AI in Finance",
          "Financial Data Analytics"
        ]
      }
    ],
    freeResources: [
      { name: "FinTech Course by University of Hong Kong", url: "#", type: "Course" },
      { name: "Stripe Documentation", url: "#", type: "Documentation" },
      { name: "Plaid Developer Resources", url: "#", type: "Platform" },
      { name: "Financial APIs Guide", url: "#", type: "Guide" }
    ],
    paidResources: [
      { name: "FinTech Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Blockchain in Finance", url: "#", type: "Course", platform: "edX", price: "$149" }
    ],
    certifications: [
      { name: "Certified FinTech Professional", provider: "FinTech Institute", level: "Professional" },
      { name: "Blockchain in Finance", provider: "MIT", level: "Certificate" },
      { name: "Financial Risk Manager", provider: "GARP", level: "Professional" }
    ],
    advancedSkills: [
      "Quantitative Finance",
      "Regulatory Technology",
      "Digital Identity",
      "Fraud Detection",
      "High-Frequency Trading",
      "Decentralized Finance",
      "Central Bank Digital Currencies",
      "ESG Technology"
    ],
    careerPaths: [
      "FinTech Developer",
      "Quantitative Analyst",
      "Product Manager - Financial Services",
      "Compliance Technology Specialist",
      "Blockchain Developer",
      "Risk Technology Analyst",
      "FinTech Consultant"
    ]
  },
  "edtech": {
    title: "Educational Technology (EdTech)",
    description: "Transform education through innovative technology solutions",
    duration: "6-8 months",
    level: "Intermediate",
    rating: 4.4,
    students: "24K+",
    color: "from-indigo-500 to-blue-600",
    roadmap: [
      {
        phase: "Educational Foundations",
        duration: "3-4 weeks",
        topics: [
          "Learning Theory & Psychology",
          "Instructional Design",
          "Educational Assessment",
          "Curriculum Development",
          "Accessibility in Education"
        ]
      },
      {
        phase: "Technology Integration",
        duration: "6-8 weeks",
        topics: [
          "Learning Management Systems",
          "Interactive Content Creation",
          "Video & Multimedia Production",
          "Mobile Learning Applications",
          "Virtual Reality in Education"
        ]
      },
      {
        phase: "Data & Analytics",
        duration: "6-8 weeks",
        topics: [
          "Learning Analytics",
          "Student Performance Tracking",
          "Adaptive Learning Systems",
          "Educational Data Mining",
          "Personalization Algorithms"
        ]
      },
      {
        phase: "Advanced EdTech",
        duration: "4-6 weeks",
        topics: [
          "AI-Powered Tutoring",
          "Gamification in Learning",
          "Blockchain Credentials",
          "EdTech Product Management",
          "Scaling Educational Platforms"
        ]
      }
    ],
    freeResources: [
      { name: "MIT OpenCourseWare", url: "#", type: "Platform" },
      { name: "Khan Academy Developer Resources", url: "#", type: "Documentation" },
      { name: "Google for Education", url: "#", type: "Platform" },
      { name: "EdX Course Creation", url: "#", type: "Guide" }
    ],
    paidResources: [
      { name: "Educational Technology Specialization", url: "#", type: "Course", platform: "Coursera", price: "$39/month" },
      { name: "Learning Experience Design", url: "#", type: "Course", platform: "Udemy", price: "$89" }
    ],
    certifications: [
      { name: "Google for Education Certified", provider: "Google", level: "Professional" },
      { name: "Instructional Design Certificate", provider: "ATD", level: "Professional" },
      { name: "Learning Analytics Certificate", provider: "EdX", level: "Professional" }
    ],
    advancedSkills: [
      "Adaptive Learning",
      "Micro-Learning",
      "Social Learning Platforms",
      "Educational Gaming",
      "Virtual Classrooms",
      "AI Tutoring Systems",
      "Competency-Based Learning",
      "Learning Path Optimization"
    ],
    careerPaths: [
      "EdTech Developer",
      "Learning Experience Designer",
      "Educational Product Manager",
      "Instructional Technology Specialist",
      "Learning Analytics Specialist",
      "Educational Consultant",
      "Chief Learning Officer"
    ]
  },
  "healthtech": {
    title: "Health Technology (HealthTech)",
    description: "Revolutionize healthcare through digital innovation and medical technology",
    duration: "8-10 months",
    level: "Advanced",
    rating: 4.7,
    students: "31K+",
    color: "from-cyan-500 to-blue-500",
    roadmap: [
      {
        phase: "Healthcare Fundamentals",
        duration: "4-6 weeks",
        topics: [
          "Healthcare Systems Overview",
          "Medical Terminology",
          "Healthcare Regulations (HIPAA)",
          "Clinical Workflows",
          "Healthcare Quality & Safety"
        ]
      },
      {
        phase: "Health Informatics",
        duration: "6-8 weeks",
        topics: [
          "Electronic Health Records",
          "Health Information Exchange",
          "Clinical Decision Support",
          "Medical Coding & Standards",
          "Interoperability"
        ]
      },
      {
        phase: "Digital Health Solutions",
        duration: "8-10 weeks",
        topics: [
          "Telemedicine Platforms",
          "Mobile Health Apps",
          "Wearable Device Integration",
          "Remote Patient Monitoring",
          "Digital Therapeutics"
        ]
      },
      {
        phase: "Advanced HealthTech",
        duration: "6-8 weeks",
        topics: [
          "AI in Healthcare",
          "Medical Imaging Analysis",
          "Precision Medicine",
          "Genomics & Bioinformatics",
          "Healthcare Analytics"
        ]
      }
    ],
    freeResources: [
      { name: "Healthcare Information Technology", url: "#", type: "Course" },
      { name: "FHIR Documentation", url: "#", type: "Documentation" },
      { name: "CDC Health Data Standards", url: "#", type: "Guide" },
      { name: "WHO Digital Health", url: "#", type: "Platform" }
    ],
    paidResources: [
      { name: "Health Informatics Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Digital Health Course", url: "#", type: "Course", platform: "edX", price: "$199" }
    ],
    certifications: [
      { name: "Certified Health Data Analyst", provider: "AHIMA", level: "Professional" },
      { name: "Health Information Technology", provider: "CompTIA", level: "Professional" },
      { name: "Epic Certification", provider: "Epic", level: "Specialist" }
    ],
    advancedSkills: [
      "Clinical AI/ML",
      "Digital Biomarkers",
      "Virtual Clinical Trials",
      "Healthcare Blockchain",
      "Mental Health Tech",
      "Pharmaceutical Technology",
      "Medical Device Software",
      "Population Health Management"
    ],
    careerPaths: [
      "Health Informatics Specialist",
      "Clinical Data Manager",
      "Digital Health Product Manager",
      "Healthcare Software Engineer",
      "Telemedicine Specialist",
      "Health Analytics Consultant",
      "Chief Medical Information Officer"
    ]
  },
  "agtech": {
    title: "Agricultural Technology (AgTech)",
    description: "Transform agriculture with precision farming and sustainable technology",
    duration: "6-8 months",
    level: "Intermediate",
    rating: 4.3,
    students: "15K+",
    color: "from-green-600 to-lime-500",
    roadmap: [
      {
        phase: "Agricultural Fundamentals",
        duration: "3-4 weeks",
        topics: [
          "Crop Science Basics",
          "Soil Science & Management",
          "Plant Biology & Growth",
          "Sustainable Agriculture",
          "Agricultural Economics"
        ]
      },
      {
        phase: "Precision Agriculture",
        duration: "6-8 weeks",
        topics: [
          "GPS & GIS Technology",
          "Remote Sensing",
          "Drone Technology",
          "Sensor Networks",
          "Variable Rate Technology"
        ]
      },
      {
        phase: "Data & Analytics",
        duration: "6-8 weeks",
        topics: [
          "Agricultural Data Collection",
          "Crop Modeling",
          "Yield Prediction",
          "Weather Data Integration",
          "Farm Management Software"
        ]
      },
      {
        phase: "Advanced AgTech",
        duration: "4-6 weeks",
        topics: [
          "AI in Agriculture",
          "Robotic Farming",
          "Vertical Farming",
          "Blockchain in Supply Chain",
          "Climate Smart Agriculture"
        ]
      }
    ],
    freeResources: [
      { name: "Precision Agriculture Basics", url: "#", type: "Course" },
      { name: "FAO Digital Agriculture", url: "#", type: "Platform" },
      { name: "USDA Agricultural Technology", url: "#", type: "Guide" },
      { name: "Open Agriculture Data", url: "#", type: "Dataset" }
    ],
    paidResources: [
      { name: "Precision Agriculture Specialization", url: "#", type: "Course", platform: "Coursera", price: "$39/month" },
      { name: "Agricultural Technology Course", url: "#", type: "Course", platform: "Udemy", price: "$79" }
    ],
    certifications: [
      { name: "Certified Precision Agriculture", provider: "American Society of Agronomy", level: "Professional" },
      { name: "Agricultural Technology Certificate", provider: "University of California", level: "Certificate" },
      { name: "Sustainable Agriculture Certification", provider: "Rodale Institute", level: "Professional" }
    ],
    advancedSkills: [
      "Autonomous Farming",
      "Crop Disease Detection",
      "Smart Irrigation",
      "Agricultural Robotics",
      "Livestock Monitoring",
      "Supply Chain Optimization",
      "Carbon Credit Technology",
      "Food Safety Tech"
    ],
    careerPaths: [
      "Agricultural Technology Specialist",
      "Precision Agriculture Consultant",
      "Farm Management Software Developer",
      "Agricultural Data Scientist",
      "Drone Technology Specialist",
      "AgTech Product Manager",
      "Sustainable Agriculture Advisor"
    ]
  },
  "renewable-energy": {
    title: "Renewable Energy Technology",
    description: "Drive the clean energy transition with sustainable technology solutions",
    duration: "7-9 months",
    level: "Intermediate to Advanced",
    rating: 4.5,
    students: "21K+",
    color: "from-yellow-400 to-green-500",
    roadmap: [
      {
        phase: "Energy Fundamentals",
        duration: "4-5 weeks",
        topics: [
          "Energy Systems Overview",
          "Physics of Energy Conversion",
          "Grid Infrastructure",
          "Energy Storage Basics",
          "Environmental Impact"
        ]
      },
      {
        phase: "Renewable Technologies",
        duration: "6-8 weeks",
        topics: [
          "Solar Photovoltaic Systems",
          "Wind Energy Technology",
          "Hydroelectric Power",
          "Geothermal Energy",
          "Biomass & Bioenergy"
        ]
      },
      {
        phase: "Smart Grid & Storage",
        duration: "6-8 weeks",
        topics: [
          "Smart Grid Technology",
          "Battery Storage Systems",
          "Grid Integration",
          "Energy Management Systems",
          "Demand Response"
        ]
      },
      {
        phase: "Advanced Applications",
        duration: "5-7 weeks",
        topics: [
          "Microgrid Design",
          "Energy Forecasting",
          "AI in Energy Systems",
          "Electric Vehicle Integration",
          "Green Hydrogen"
        ]
      }
    ],
    freeResources: [
      { name: "National Renewable Energy Laboratory", url: "#", type: "Platform" },
      { name: "International Energy Agency", url: "#", type: "Research" },
      { name: "Solar Power Engineering", url: "#", type: "Course" },
      { name: "Wind Energy Handbook", url: "#", type: "Book" }
    ],
    paidResources: [
      { name: "Renewable Energy Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Solar Energy Engineering", url: "#", type: "Course", platform: "edX", price: "$149" }
    ],
    certifications: [
      { name: "Certified Energy Manager", provider: "Association of Energy Engineers", level: "Professional" },
      { name: "Solar PV Installer Certification", provider: "NABCEP", level: "Professional" },
      { name: "Wind Energy Certification", provider: "Global Wind Organization", level: "Professional" }
    ],
    advancedSkills: [
      "Energy System Modeling",
      "Power Electronics",
      "Grid Modernization",
      "Energy Analytics",
      "Carbon Accounting",
      "Offshore Wind Technology",
      "Energy Policy & Economics",
      "Sustainable Engineering"
    ],
    careerPaths: [
      "Renewable Energy Engineer",
      "Energy Systems Analyst",
      "Solar/Wind Project Developer",
      "Grid Integration Specialist",
      "Energy Storage Engineer",
      "Sustainability Consultant",
      "Clean Energy Product Manager"
    ]
  },
  "space-technology": {
    title: "Space Technology",
    description: "Explore the cosmos through aerospace engineering and space systems",
    duration: "10-12 months",
    level: "Advanced",
    rating: 4.8,
    students: "14K+",
    color: "from-indigo-600 to-purple-700",
    roadmap: [
      {
        phase: "Aerospace Fundamentals",
        duration: "5-6 weeks",
        topics: [
          "Orbital Mechanics",
          "Spacecraft Systems",
          "Propulsion Systems",
          "Materials Science",
          "Space Environment"
        ]
      },
      {
        phase: "Satellite Technology",
        duration: "8-10 weeks",
        topics: [
          "Satellite Design",
          "Communication Systems",
          "Earth Observation",
          "Navigation Systems (GPS)",
          "Satellite Operations"
        ]
      },
      {
        phase: "Mission Planning",
        duration: "8-10 weeks",
        topics: [
          "Mission Design",
          "Launch Systems",
          "Ground Segment",
          "Mission Operations",
          "Systems Engineering"
        ]
      },
      {
        phase: "Advanced Space Tech",
        duration: "6-8 weeks",
        topics: [
          "CubeSats & SmallSats",
          "Interplanetary Missions",
          "Space Exploration",
          "Commercial Space",
          "Space Manufacturing"
        ]
      }
    ],
    freeResources: [
      { name: "NASA Technical Reports", url: "#", type: "Documentation" },
      { name: "ESA Educational Resources", url: "#", type: "Platform" },
      { name: "MIT Aerospace Engineering", url: "#", type: "Course" },
      { name: "SpaceX Falcon User's Guide", url: "#", type: "Guide" }
    ],
    paidResources: [
      { name: "Introduction to Aerospace Engineering", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Satellite Technology Course", url: "#", type: "Course", platform: "edX", price: "$199" }
    ],
    certifications: [
      { name: "Systems Engineering Professional", provider: "INCOSE", level: "Professional" },
      { name: "Project Management Professional", provider: "PMI", level: "Professional" },
      { name: "Aerospace Engineering Certificate", provider: "MIT", level: "Certificate" }
    ],
    advancedSkills: [
      "Spacecraft Autonomy",
      "Deep Space Communication",
      "In-Orbit Servicing",
      "Space Debris Mitigation",
      "Planetary Protection",
      "Space Resource Utilization",
      "Reusable Launch Systems",
      "Space-based Solar Power"
    ],
    careerPaths: [
      "Aerospace Engineer",
      "Satellite Systems Engineer",
      "Mission Operations Engineer",
      "Spacecraft Designer",
      "Launch Vehicle Engineer",
      "Space Mission Planner",
      "Space Technology Consultant"
    ]
  },
  "computer-graphics": {
    title: "Computer Graphics & Animation",
    description: "Create stunning visual effects and immersive digital experiences",
    duration: "7-9 months",
    level: "Intermediate to Advanced",
    rating: 4.6,
    students: "38K+",
    color: "from-pink-500 to-violet-500",
    roadmap: [
      {
        phase: "Graphics Fundamentals",
        duration: "4-5 weeks",
        topics: [
          "Linear Algebra for Graphics",
          "3D Mathematics",
          "Color Theory",
          "Digital Image Processing",
          "Computer Vision Basics"
        ]
      },
      {
        phase: "3D Modeling & Animation",
        duration: "6-8 weeks",
        topics: [
          "3D Modeling Techniques",
          "Character Rigging",
          "Animation Principles",
          "Lighting & Shading",
          "Texturing & Materials"
        ]
      },
      {
        phase: "Rendering & Effects",
        duration: "8-10 weeks",
        topics: [
          "Ray Tracing",
          "Rasterization",
          "Particle Systems",
          "Fluid Simulation",
          "Visual Effects (VFX)"
        ]
      },
      {
        phase: "Real-time Graphics",
        duration: "6-8 weeks",
        topics: [
          "Game Engine Graphics",
          "Shader Programming",
          "Performance Optimization",
          "Virtual Reality Graphics",
          "Augmented Reality"
        ]
      }
    ],
    freeResources: [
      { name: "Blender Tutorials", url: "#", type: "Tutorial" },
      { name: "OpenGL Programming Guide", url: "#", type: "Documentation" },
      { name: "Computer Graphics Course", url: "#", type: "Course" },
      { name: "Pixar in a Box", url: "#", type: "Interactive" }
    ],
    paidResources: [
      { name: "3D Animation Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Maya Complete Course", url: "#", type: "Course", platform: "Udemy", price: "$149" }
    ],
    certifications: [
      { name: "Autodesk Maya Certified", provider: "Autodesk", level: "Professional" },
      { name: "Adobe After Effects Certified", provider: "Adobe", level: "Expert" },
      { name: "Unity 3D Artist Certification", provider: "Unity", level: "Professional" }
    ],
    advancedSkills: [
      "Procedural Generation",
      "Motion Capture",
      "Photorealistic Rendering",
      "Real-time Ray Tracing",
      "Volumetric Rendering",
      "Machine Learning in Graphics",
      "Virtual Production",
      "GPU Programming"
    ],
    careerPaths: [
      "3D Artist",
      "Technical Artist",
      "VFX Supervisor",
      "Game Graphics Programmer",
      "Animation Director",
      "Graphics Software Engineer",
      "Creative Technology Director"
    ]
  },
  "computational-biology": {
    title: "Computational Biology & Bioinformatics",
    description: "Apply computational methods to solve complex biological problems",
    duration: "9-12 months",
    level: "Advanced",
    rating: 4.5,
    students: "16K+",
    color: "from-teal-400 to-green-600",
    roadmap: [
      {
        phase: "Biology Fundamentals",
        duration: "4-6 weeks",
        topics: [
          "Molecular Biology",
          "Genetics & Genomics",
          "Protein Structure",
          "Cell Biology",
          "Evolution & Phylogenetics"
        ]
      },
      {
        phase: "Computational Methods",
        duration: "6-8 weeks",
        topics: [
          "Python for Bioinformatics",
          "R for Statistical Analysis",
          "Sequence Analysis",
          "Database Design",
          "Algorithm Development"
        ]
      },
      {
        phase: "Genomics & Proteomics",
        duration: "8-10 weeks",
        topics: [
          "Next-Generation Sequencing",
          "Genome Assembly",
          "Variant Calling",
          "Protein Structure Prediction",
          "Molecular Dynamics"
        ]
      },
      {
        phase: "Advanced Applications",
        duration: "6-8 weeks",
        topics: [
          "Machine Learning in Biology",
          "Systems Biology",
          "Drug Discovery",
          "Personalized Medicine",
          "Synthetic Biology"
        ]
      }
    ],
    freeResources: [
      { name: "Bioinformatics Algorithms", url: "#", type: "Course" },
      { name: "NCBI Resources", url: "#", type: "Database" },
      { name: "BioPython Tutorial", url: "#", type: "Documentation" },
      { name: "Rosalind Problems", url: "#", type: "Practice" }
    ],
    paidResources: [
      { name: "Bioinformatics Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Computational Biology Course", url: "#", type: "Course", platform: "edX", price: "$149" }
    ],
    certifications: [
      { name: "Certified Bioinformatics Professional", provider: "ISCB", level: "Professional" },
      { name: "Genomics Certificate", provider: "Johns Hopkins", level: "Certificate" },
      { name: "Computational Biology Certificate", provider: "MIT", level: "Professional" }
    ],
    advancedSkills: [
      "Single-cell Analysis",
      "Metagenomics",
      "Structural Bioinformatics",
      "Network Biology",
      "Pharmacogenomics",
      "Epigenomics",
      "Clinical Bioinformatics",
      "AI Drug Discovery"
    ],
    careerPaths: [
      "Bioinformatics Scientist",
      "Computational Biologist",
      "Genomics Data Analyst",
      "Research Scientist",
      "Biotech Software Engineer",
      "Clinical Bioinformatician",
      "Pharmaceutical Researcher"
    ]
  },
  "environmental-technology": {
    title: "Environmental Technology",
    description: "Develop solutions for environmental challenges and sustainability",
    duration: "6-8 months",
    level: "Intermediate",
    rating: 4.4,
    students: "19K+",
    color: "from-green-500 to-blue-400",
    roadmap: [
      {
        phase: "Environmental Science",
        duration: "3-4 weeks",
        topics: [
          "Environmental Systems",
          "Pollution & Contamination",
          "Climate Science",
          "Ecology & Biodiversity",
          "Environmental Regulations"
        ]
      },
      {
        phase: "Monitoring & Assessment",
        duration: "6-7 weeks",
        topics: [
          "Environmental Sensors",
          "Remote Sensing",
          "GIS Applications",
          "Air Quality Monitoring",
          "Water Quality Assessment"
        ]
      },
      {
        phase: "Treatment Technologies",
        duration: "6-8 weeks",
        topics: [
          "Water Treatment Systems",
          "Waste Management",
          "Soil Remediation",
          "Emission Control",
          "Renewable Resource Recovery"
        ]
      },
      {
        phase: "Advanced Solutions",
        duration: "4-6 weeks",
        topics: [
          "Green Technology",
          "Circular Economy",
          "Carbon Capture",
          "Environmental Modeling",
          "Sustainability Metrics"
        ]
      }
    ],
    freeResources: [
      { name: "EPA Environmental Technology", url: "#", type: "Platform" },
      { name: "Environmental Engineering Course", url: "#", type: "Course" },
      { name: "NASA Earth Data", url: "#", type: "Dataset" },
      { name: "Green Technology Guide", url: "#", type: "Guide" }
    ],
    paidResources: [
      { name: "Environmental Engineering Specialization", url: "#", type: "Course", platform: "Coursera", price: "$49/month" },
      { name: "Sustainable Technology Course", url: "#", type: "Course", platform: "edX", price: "$99" }
    ],
    certifications: [
      { name: "Environmental Engineer", provider: "NCEES", level: "Professional" },
      { name: "Certified Environmental Professional", provider: "NAEP", level: "Professional" },
      { name: "Sustainability Professional", provider: "ISSP", level: "Professional" }
    ],
    advancedSkills: [
      "Life Cycle Assessment",
      "Environmental Impact Assessment",
      "Green Building Technology",
      "Ecosystem Restoration",
      "Environmental Biotechnology",
      "Pollution Prevention",
      "Climate Adaptation",
      "Environmental Data Analytics"
    ],
    careerPaths: [
      "Environmental Engineer",
      "Sustainability Consultant",
      "Environmental Data Scientist",
      "Green Technology Specialist",
      "Environmental Compliance Manager",
      "Climate Change Analyst",
      "Environmental Project Manager"
    ]
  }
};
