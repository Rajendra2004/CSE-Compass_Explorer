
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Clock, Star, Users, Award, CheckCircle, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

const CourseDetail = () => {
  const { courseId } = useParams();
  const { toast } = useToast();
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [isLearningStarted, setIsLearningStarted] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    if (courseId) {
      const savedProgress = localStorage.getItem(`course-progress-${courseId}`);
      const savedStarted = localStorage.getItem(`course-started-${courseId}`);
      if (savedProgress) {
        setCompletedTopics(JSON.parse(savedProgress));
      }
      if (savedStarted) {
        setIsLearningStarted(JSON.parse(savedStarted));
      }
    }
  }, [courseId]);

  // Save progress to localStorage
  const saveProgress = (topics: string[], started: boolean) => {
    if (courseId) {
      localStorage.setItem(`course-progress-${courseId}`, JSON.stringify(topics));
      localStorage.setItem(`course-started-${courseId}`, JSON.stringify(started));
    }
  };

  const toggleTopicCompletion = (topic: string) => {
    const newCompletedTopics = completedTopics.includes(topic)
      ? completedTopics.filter(t => t !== topic)
      : [...completedTopics, topic];
    
    setCompletedTopics(newCompletedTopics);
    saveProgress(newCompletedTopics, isLearningStarted);
    
    toast({
      title: completedTopics.includes(topic) ? "Topic unmarked" : "Topic completed!",
      description: completedTopics.includes(topic) 
        ? `${topic} unmarked as incomplete` 
        : `Great job completing ${topic}`,
    });
  };

  const startLearningPath = () => {
    setIsLearningStarted(true);
    saveProgress(completedTopics, true);
    toast({
      title: "Learning path started!",
      description: "Your progress will be tracked. Good luck on your journey!",
    });
  };

  const resetProgress = () => {
    setCompletedTopics([]);
    setIsLearningStarted(false);
    if (courseId) {
      localStorage.removeItem(`course-progress-${courseId}`);
      localStorage.removeItem(`course-started-${courseId}`);
    }
    toast({
      title: "Progress reset",
      description: "Your learning progress has been reset.",
    });
  };

  // Complete course data for all specializations
  const courseData = {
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
        { name: "The Complete Web Developer Course", url: "#", platform: "Udemy", price: "$89" },
        { name: "Frontend Masters Subscription", url: "#", platform: "Frontend Masters", price: "$39/month" },
        { name: "Pluralsight Web Development Path", url: "#", platform: "Pluralsight", price: "$29/month" },
        { name: "The Odin Project Premium", url: "#", platform: "The Odin Project", price: "$15/month" }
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
        { name: "DataCamp Subscription", url: "#", platform: "DataCamp", price: "$35/month" },
        { name: "Udacity Data Science Nanodegree", url: "#", platform: "Udacity", price: "$399/month" }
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
        { name: "DeepLearning.ai Specialization", url: "#", platform: "Coursera", price: "$49/month" },
        { name: "Udacity AI Nanodegree", url: "#", platform: "Udacity", price: "$399/month" }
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
        { name: "Offensive Security Training", url: "#", platform: "OffSec", price: "$1499" },
        { name: "SANS Training", url: "#", platform: "SANS", price: "$7000+" }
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
        { name: "The Complete React Native Course", url: "#", platform: "Udemy", price: "$94" },
        { name: "Flutter & Dart Course", url: "#", platform: "Udemy", price: "$84" }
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
        { name: "AWS Certified Solutions Architect", url: "#", platform: "AWS", price: "$150" },
        { name: "A Cloud Guru Subscription", url: "#", platform: "A Cloud Guru", price: "$35/month" }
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
        { name: "ConsenSys Academy", url: "#", platform: "ConsenSys", price: "$995" },
        { name: "Blockchain Specialization", url: "#", platform: "Coursera", price: "$49/month" }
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
        { name: "Complete Unity Developer", url: "#", platform: "Udemy", price: "$94" },
        { name: "Unreal Engine Masterclass", url: "#", platform: "Udemy", price: "$84" }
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
        { name: "DevOps Engineer Bootcamp", url: "#", platform: "Udemy", price: "$89" },
        { name: "Linux Academy DevOps", url: "#", platform: "A Cloud Guru", price: "$35/month" }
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
        { name: "UX/UI Design Bootcamp", url: "#", platform: "Udemy", price: "$94" },
        { name: "Interaction Design Foundation", url: "#", platform: "IxDF", price: "$16/month" }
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
        { name: "Software Engineering Fundamentals", url: "#", platform: "Pluralsight", price: "$29/month" },
        { name: "System Design Interview Course", url: "#", platform: "Educative", price: "$79" }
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
        { name: "Oracle Database Administration", url: "#", platform: "Oracle University", price: "$4000" },
        { name: "Microsoft SQL Server Training", url: "#", platform: "Microsoft", price: "$2000" }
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
    }
  };

  const course = courseData[courseId as keyof typeof courseData];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <Link to="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Calculate progress
  const totalTopics = course.roadmap.reduce((acc, phase) => acc + phase.topics.length, 0);
  const completedCount = completedTopics.length;
  const progressPercentage = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/courses" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Link>

        {/* Course Header */}
        <div className="mb-8">
          <div className={`h-1 bg-gradient-to-r ${course.color} rounded-full mb-6`} />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>
              <p className="text-xl text-gray-600 mb-6">{course.description}</p>
              
              <div className="flex flex-wrap gap-6 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span>{course.rating} rating</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{course.students} students</span>
                </div>
                <Badge variant="secondary">{course.level}</Badge>
              </div>
            </div>
            
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLearningStarted && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{progressPercentage}%</span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                    <div className="text-sm text-gray-600">
                      {completedCount} of {totalTopics} topics completed
                    </div>
                  </div>
                )}
                
                {!isLearningStarted ? (
                  <Button 
                    onClick={startLearningPath}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Start Learning Path
                  </Button>
                ) : (
                  <Button 
                    onClick={resetProgress}
                    variant="outline"
                    className="w-full"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset Progress
                  </Button>
                )}
                
                <div className="text-sm text-gray-600 space-y-2">
                  <div>📚 {course.roadmap.length} learning phases</div>
                  <div>🎯 {course.careerPaths.length} career paths</div>
                  <div>🏆 {course.certifications.length} certifications</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="career">Career Path</TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Learning Roadmap</h2>
            <div className="space-y-6">
              {course.roadmap.map((phase, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">
                        Phase {index + 1}: {phase.phase}
                      </CardTitle>
                      <Badge variant="outline">{phase.duration}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {phase.topics.map((topic, topicIndex) => {
                        const isCompleted = completedTopics.includes(topic);
                        return (
                          <div 
                            key={topicIndex} 
                            className={`flex items-center space-x-2 p-2 rounded cursor-pointer transition-colors ${
                              isLearningStarted ? 'hover:bg-gray-50' : ''
                            } ${isCompleted ? 'bg-green-50' : ''}`}
                            onClick={() => isLearningStarted && toggleTopicCompletion(topic)}
                          >
                            <CheckCircle className={`h-4 w-4 ${isCompleted ? 'text-green-500' : 'text-gray-300'}`} />
                            <span className={`text-gray-700 ${isCompleted ? 'line-through text-green-700' : ''}`}>
                              {topic}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {isLearningStarted && (
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-blue-900 mb-2">💡 Learning Tip</h3>
                  <p className="text-blue-800">
                    Click on any topic to mark it as completed and track your progress! 
                    Your progress is automatically saved locally.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Free Resources</h3>
                <div className="space-y-3">
                  {course.freeResources.map((resource, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900">{resource.name}</h4>
                            <Badge variant="outline" className="text-xs mt-1">{resource.type}</Badge>
                          </div>
                          <ExternalLink className="h-4 w-4 text-gray-400" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Premium Resources</h3>
                <div className="space-y-3">
                  {course.paidResources.map((resource, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900">{resource.name}</h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="outline" className="text-xs">{resource.platform}</Badge>
                              <span className="text-sm text-green-600 font-medium">{resource.price}</span>
                            </div>
                          </div>
                          <ExternalLink className="h-4 w-4 text-gray-400" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="certifications" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Industry Certifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {course.certifications.map((cert, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{cert.name}</CardTitle>
                        <p className="text-gray-600">by {cert.provider}</p>
                      </div>
                      <Award className="h-6 w-6 text-yellow-500" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary">{cert.level}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-blue-900 mb-2">Advanced Skills to Master</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {course.advancedSkills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="justify-center text-blue-700 border-blue-300">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="career" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Career Opportunities</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {course.careerPaths.map((career, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{career}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-green-900 mb-3">Career Impact & Applications</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-green-800">
                  <div>
                    <h4 className="font-medium mb-2">Real-world Applications:</h4>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>E-commerce platforms & marketplaces</li>
                      <li>Social media & networking applications</li>
                      <li>Business management systems</li>
                      <li>Educational & learning platforms</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Industry Opportunities:</h4>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>Technology startups & enterprises</li>
                      <li>Digital agencies & consulting</li>
                      <li>Financial services & fintech</li>
                      <li>Healthcare & biotech companies</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CourseDetail;
