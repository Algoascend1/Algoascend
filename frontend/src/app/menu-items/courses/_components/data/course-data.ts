import course1 from "@/assets/courses/courses1.jpg";
import course2 from "@/assets/courses/courses2.jpg";
import course3 from "@/assets/courses/courses3.jpg";
import course4 from "@/assets/courses/courses4.jpg";
import course5 from "@/assets/courses/courses5.jpg";
import course6 from "@/assets/courses/courses6.jpg";
import course7 from "@/assets/courses/courses7.jpg";
import course8 from "@/assets/courses/courses8.jpg";
import course9 from "@/assets/courses/courses9.jpg";
import course10 from "@/assets/courses/courses10.jpg";
import course11 from "@/assets/courses/courses11.jpg";
import course12 from "@/assets/courses/courses12.jpg";
import course13 from "@/assets/courses/courses13.jpg";
import course14 from "@/assets/courses/courses14.jpg";
import course15 from "@/assets/courses/courses15.jpg";

export type Course = {
  id: number;
  title: string;
  price: string;
  image: string;
  video: string;
  description: string;
  features: string[];
  duration: string;
  level: string;
  category: string;
  gstIncluded: boolean;
  syllabus: string;
};

export type CourseGroup = {
  groupName: string;
  slug?: string;
  courses: Course[];
};

export const courseGroups: CourseGroup[] = [
  {
  slug: "foundations",
  groupName: "Programming Foundations",
  courses: [
    {
      id: 1,
      title: "C & C++ Programming Fundamentals",
      price: "₹16,000",
      image: course12,
      video: "",
      description:
        "Build a strong programming foundation with C and C++ through practical coding, logic building and real-world problem solving.",
      features: [
        "Programming Logic",
        "Hands-on Coding",
        "Problem Solving",
        "Projects",
      ],
      duration: "16 Weeks",
      level: "Beginner",
      category: "Programming",
      gstIncluded: true,
      syllabus: "/syllabus/C++%20Course%20New.pdf",
    },

    {
      id: 2,
      title: "Python & Computer Science Foundations",
      price: "₹20,000",
      image: course4,
      video: "",
      description:
        "Learn Python from scratch while mastering core Computer Science concepts used in software engineering and AI.",
      features: [
        "Python",
        "Data Structures",
        "Algorithms",
        "Computer Science",
      ],
      duration: "20 Weeks",
      level: "Beginner",
      category: "Programming",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-1%20PYTHON%20AND%20COMPUTER%20SCIENCE%20FOUNDATIONS.pdf",
    },

    {
      id: 3,
      title: "Data Structures & Algorithms",
      price: "₹16,000",
      image: course5,
      video: "",
      description:
        "Master Data Structures & Algorithms for coding interviews, competitive programming and product-based companies.",
      features: [
        "Interview Preparation",
        "Problem Solving",
        "Coding Patterns",
        "Mock Tests",
      ],
      duration: "18 Weeks",
      level: "Intermediate",
      category: "Programming",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-1%20DATA%20STRUCTURES%20NEW.pdf",
    },
  ],
},
{
  slug: "software-development",
  groupName: "Software Development",
  courses: [
    {
      id: 4,
      title: "Java & Spring Boot Foundations",
      price: "₹16,000",
      image: course13,
      video: "",
      description:
        "Master Java, Object-Oriented Programming and Spring Boot to build enterprise-grade backend applications.",
      features: [
        "Core Java",
        "Spring Boot",
        "REST APIs",
        "Projects",
      ],
      duration: "18 Weeks",
      level: "Intermediate",
      category: "Software Development",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-4%20SPRINGBOOT%20NEW.pdf",
    },

    {
      id: 5,
      title: "Front End Development",
      price: "₹16,000",
      image: course14,
      video: "",
      description:
        "Build beautiful and responsive web applications using HTML, CSS, JavaScript and React.",
      features: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React",
      ],
      duration: "16 Weeks",
      level: "Beginner",
      category: "Software Development",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-2%20WEB%20DEVELOPMENT%20NEW.pdf",
    },

    {
      id: 6,
      title: "Backend Development",
      price: "₹16,000",
      image: course9,
      video: "",
      description:
        "Build scalable backend applications using Node.js, Express.js, MongoDB and REST APIs.",
      features: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
      ],
      duration: "18 Weeks",
      level: "Intermediate",
      category: "Software Development",
      gstIncluded: true,
      syllabus: "/syllabus/backend.pdf",
    },
  ],
},
{
  slug: "data-ai",
  groupName: "Data Science & Artificial Intelligence",
  courses: [
    {
      id: 7,
      title: "Data Science & Analytics",
      price: "₹20,000",
      image: course2,
      video: "",
      description:
        "Master data analysis, visualization and predictive analytics using modern tools and real-world datasets.",
      features: [
        "Python",
        "Pandas",
        "Power BI",
        "Data Visualization",
      ],
      duration: "24 Weeks",
      level: "Intermediate",
      category: "Data Science",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-2%20DATA%20SCIENCE%20%26%20ANALYTICS%20MASTERy.pdf",
    },

    {
      id: 8,
      title: "Machine Learning Engineering",
      price: "₹20,000",
      image: course7,
      video: "",
      description:
        "Design, train and deploy production-ready Machine Learning systems using industry-standard practices.",
      features: [
        "Scikit-Learn",
        "Feature Engineering",
        "Model Deployment",
        "ML Projects",
      ],
      duration: "24 Weeks",
      level: "Intermediate",
      category: "Artificial Intelligence",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-4%20MACHINE%20LEARNING%20ENGINEERING%20.pdf",
    },

    {
      id: 9,
      title: "Deep Learning & Advanced AI",
      price: "₹20,000",
      image: course11,
      video: "",
      description:
        "Master Neural Networks, Computer Vision, NLP and modern Deep Learning architectures.",
      features: [
        "TensorFlow",
        "PyTorch",
        "Computer Vision",
        "Neural Networks",
      ],
      duration: "24 Weeks",
      level: "Advanced",
      category: "Artificial Intelligence",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-5%20DEEP%20LEARNING%20AND%20ADVANCED%20AI.pdf",
    },

    {
      id: 10,
      title: "Data Engineering",
      price: "₹20,000",
      image: course8,
      video: "",
      description:
        "Learn modern Data Engineering using Apache Spark, Kafka, SQL and cloud-native data pipelines.",
      features: [
        "Apache Spark",
        "Kafka",
        "SQL",
        "Data Pipelines",
      ],
      duration: "22 Weeks",
      level: "Advanced",
      category: "Data Engineering",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-3%20DATA%20ENGINEERING%20NEW.pdf",
    },

    {
      id: 11,
      title: "Cloud, MLOps & Deployment",
      price: "₹20,000",
      image: course10,
      video: "",
      description:
        "Deploy applications and ML models using Docker, Kubernetes, AWS and complete CI/CD workflows.",
      features: [
        "Docker",
        "Kubernetes",
        "AWS",
        "CI/CD",
      ],
      duration: "20 Weeks",
      level: "Advanced",
      category: "Cloud Computing",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-7%20CLOUD,%20MLOPS%20%26%20DEPLOYMENT.pdf",
    },
  ],
},
{
  slug: "ai-specialization",
  groupName: "AI Specialization",
  courses: [
    {
      id: 12,
      title: "Generative AI & LLM Engineering",
      price: "₹20,000",
      image: course6,
      video: "",
      description:
        "Master Large Language Models, Prompt Engineering, Retrieval-Augmented Generation (RAG), AI Agents and build production-ready Generative AI applications.",
      features: [
        "Large Language Models",
        "Prompt Engineering",
        "RAG Systems",
        "AI Agents",
      ],
      duration: "24 Weeks",
      level: "Advanced",
      category: "Generative AI",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-6%20GENERATIVE%20AI%20AND%20LLM.pdf",
    },
  ],
},

{
  slug: "design-security",
  groupName: "Design & Security",
  courses: [
    {
      id: 13,
      title: "UI/UX Design & Product Strategy",
      price: "₹16,000",
      image: course1,
      video: "",
      description:
        "Learn modern UI/UX Design, Design Thinking, Product Strategy and Figma to create exceptional digital experiences.",
      features: [
        "Figma",
        "UI Design",
        "UX Research",
        "Product Strategy",
      ],
      duration: "16 Weeks",
      level: "Beginner",
      category: "Design",
      gstIncluded: true,
      syllabus: "/syllabus/UI-UX%20Course%20NEW.pdf",
    },

    {
      id: 14,
      title: "Cybersecurity",
      price: "₹20,000",
      image: course3,
      video: "",
      description:
        "Master Ethical Hacking, Network Security, Penetration Testing, OWASP and Cyber Defense techniques.",
      features: [
        "Ethical Hacking",
        "Network Security",
        "OWASP",
        "Cyber Defense",
      ],
      duration: "20 Weeks",
      level: "Intermediate",
      category: "Cybersecurity",
      gstIncluded: true,
      syllabus: "/syllabus/COURSE-1%20CYBERSECURITY%20NEW.pdf",
    },

{
  id: 15,
  title: "Graphic Design",
  price: "₹20,000",
  image: course15,
  video: "",
  description:
    "Master professional graphic design using industry-standard tools.",
  features: [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Brand Identity Design",
    "UI/UX Fundamentals",
    // "Social Media Creatives",
    // "Print & Packaging Design",
    // "Typography & Color Theory",
    // "Portfolio Development",
  ],
  duration: "20 Weeks",
  level: "Beginner to Intermediate",
  category: "Design",
  gstIncluded: true,
  syllabus: "/syllabus/GRAPHIC%20DESIGNING%20COURSE.pdf",
}
    
  ],
},
];

