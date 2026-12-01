/**
 * Configurable Skill Dictionary for the Resume–Job Match Checker.
 *
 * Each entry defines:
 * - canonical: Standard display name used in results and scoring.
 * - aliases: Accepted variations (case-insensitive; version numbers like
 *   "React 18" or "Python 3.12" are handled automatically by the matcher).
 * - weight: Importance weight from 1 to 5 (4–5 = High, 3 = Medium, 1–2 = Low).
 * - whyItMatters: Short explanation shown when the skill is missing.
 *
 * Adding a new skill or alias only requires editing this array.
 */
const SKILL_DICTIONARY = [
  // Core Programming Languages
  {
    canonical: "JavaScript",
    aliases: ["JavaScript", "JS", "Javascript", "Java Script", "ECMAScript", "ES6", "ES2015", "ES2020"],
    weight: 5,
    whyItMatters: "Core language for web interactivity, frontend frameworks, and full-stack JS backends."
  },
  {
    canonical: "TypeScript",
    aliases: ["TypeScript", "TS", "Type Script"],
    weight: 5,
    whyItMatters: "Adds static typing to JavaScript, reducing runtime bugs in production codebases."
  },
  {
    canonical: "Python",
    aliases: ["Python"],
    weight: 5,
    whyItMatters: "Widely used for backend services, automation, scripting, data engineering, and ML."
  },
  {
    canonical: "Java",
    aliases: ["Java"],
    weight: 5,
    whyItMatters: "Key language for enterprise backends, Android systems, and scalable microservices."
  },
  {
    canonical: "C++",
    aliases: ["C++", "CPP", "C plus plus"],
    weight: 5,
    whyItMatters: "Essential for high-performance systems, low-latency software, and competitive algorithms."
  },
  {
    canonical: "C#",
    aliases: ["C#", "C Sharp", "C-Sharp"],
    weight: 4,
    whyItMatters: "Primary language for .NET backend services, enterprise apps, and game development."
  },
  {
    canonical: "Golang",
    aliases: ["Golang", "GoLang", "Go Language"],
    weight: 4,
    whyItMatters: "Valued for fast, concurrent backend services and cloud-native infrastructure tools."
  },
  {
    canonical: "Rust",
    aliases: ["Rust", "RustLang"],
    weight: 4,
    whyItMatters: "Provides memory safety without garbage collection for systems and performance-critical work."
  },
  {
    canonical: "PHP",
    aliases: ["PHP"],
    weight: 3,
    whyItMatters: "Powers many web backends, APIs, and content management platforms."
  },
  {
    canonical: "Swift",
    aliases: ["Swift", "SwiftUI"],
    weight: 3,
    whyItMatters: "Standard language for building native iOS and macOS applications."
  },
  {
    canonical: "Kotlin",
    aliases: ["Kotlin"],
    weight: 3,
    whyItMatters: "Modern preferred language for Android development and JVM backend services."
  },

  // Frontend & Web Technologies
  {
    canonical: "HTML",
    aliases: ["HTML", "HTML5", "HTML 5"],
    weight: 4,
    whyItMatters: "Forms the semantic structure and accessibility foundation of all web interfaces."
  },
  {
    canonical: "CSS",
    aliases: ["CSS", "CSS3", "CSS 3"],
    weight: 4,
    whyItMatters: "Controls responsive layouts, visual styling, and cross-browser presentation."
  },
  {
    canonical: "React",
    aliases: ["React", "ReactJS", "React.js", "React JS"],
    weight: 5,
    whyItMatters: "Industry-standard component library for building dynamic single-page web applications."
  },
  {
    canonical: "Next.js",
    aliases: ["Next.js", "NextJS", "Next JS"],
    weight: 4,
    whyItMatters: "Enables server-side rendering, routing, and full-stack React web applications."
  },
  {
    canonical: "Angular",
    aliases: ["Angular", "AngularJS", "Angular.js"],
    weight: 4,
    whyItMatters: "Structured TypeScript framework commonly used in large-scale enterprise web apps."
  },
  {
    canonical: "Vue.js",
    aliases: ["Vue.js", "VueJS", "Vue JS", "Vue"],
    weight: 4,
    whyItMatters: "Progressive frontend framework valued for fast development and clean architecture."
  },
  {
    canonical: "Tailwind CSS",
    aliases: ["Tailwind CSS", "TailwindCSS", "Tailwind"],
    weight: 3,
    whyItMatters: "Utility-first styling system that speeds up consistent, responsive UI delivery."
  },
  {
    canonical: "Bootstrap",
    aliases: ["Bootstrap"],
    weight: 2,
    whyItMatters: "Provides ready-made responsive grid and UI components for rapid prototyping."
  },
  {
    canonical: "React Native",
    aliases: ["React Native", "React-Native"],
    weight: 4,
    whyItMatters: "Allows building cross-platform iOS and Android apps from a shared JavaScript codebase."
  },
  {
    canonical: "Flutter",
    aliases: ["Flutter"],
    weight: 4,
    whyItMatters: "Cross-platform UI toolkit for compiling natively styled mobile and web apps."
  },

  // Backend, APIs & Frameworks
  {
    canonical: "Node.js",
    aliases: ["Node.js", "NodeJS", "Node JS"],
    weight: 5,
    whyItMatters: "Drives scalable, event-driven JavaScript backend servers, APIs, and tooling."
  },
  {
    canonical: "Express.js",
    aliases: ["Express.js", "ExpressJS", "Express JS"],
    weight: 4,
    whyItMatters: "Minimalist Node.js framework widely used to structure REST APIs and middleware."
  },
  {
    canonical: "Django",
    aliases: ["Django"],
    weight: 4,
    whyItMatters: "Batteries-included Python web framework for rapid, secure backend development."
  },
  {
    canonical: "Flask",
    aliases: ["Flask"],
    weight: 3,
    whyItMatters: "Lightweight Python micro-framework ideal for APIs and modular services."
  },
  {
    canonical: "FastAPI",
    aliases: ["FastAPI", "Fast API"],
    weight: 4,
    whyItMatters: "High-performance Python API framework with automatic validation and OpenAPI docs."
  },
  {
    canonical: "Spring Boot",
    aliases: ["Spring Boot", "SpringBoot", "Spring Framework"],
    weight: 4,
    whyItMatters: "Standard Java framework for production microservices and enterprise APIs."
  },
  {
    canonical: ".NET",
    aliases: [".NET", "DotNet", "Dot Net", "ASP.NET", "ASP.NET Core"],
    weight: 4,
    whyItMatters: "Cross-platform Microsoft framework for building enterprise APIs and web services."
  },
  {
    canonical: "REST API",
    aliases: ["REST API", "REST APIs", "RESTful API", "RESTful APIs", "RESTful", "REST Services"],
    weight: 4,
    whyItMatters: "Standard architecture for connecting frontend clients, mobile apps, and backend services."
  },
  {
    canonical: "GraphQL",
    aliases: ["GraphQL", "Graph QL"],
    weight: 3,
    whyItMatters: "Flexible API query language that lets clients request the exact data they need."
  },

  // Databases & Storage
  {
    canonical: "SQL",
    aliases: ["SQL"],
    weight: 5,
    whyItMatters: "Essential query language for retrieving, aggregating, and managing relational data."
  },
  {
    canonical: "PostgreSQL",
    aliases: ["PostgreSQL", "Postgres", "Postgres SQL"],
    weight: 4,
    whyItMatters: "Robust relational database prized for reliability, indexing, and complex queries."
  },
  {
    canonical: "MySQL",
    aliases: ["MySQL", "My SQL"],
    weight: 4,
    whyItMatters: "Widely deployed relational database powering web applications and analytics."
  },
  {
    canonical: "MongoDB",
    aliases: ["MongoDB", "Mongo DB", "Mongo"],
    weight: 4,
    whyItMatters: "Leading NoSQL document database suited for flexible schemas and rapid iteration."
  },
  {
    canonical: "Redis",
    aliases: ["Redis"],
    weight: 3,
    whyItMatters: "In-memory data store used for caching, session management, and message queues."
  },

  // Cloud, DevOps & Tooling
  {
    canonical: "Git",
    aliases: ["Git"],
    weight: 4,
    whyItMatters: "Fundamental version control tool for collaborating safely and tracking code history."
  },
  {
    canonical: "GitHub",
    aliases: ["GitHub", "GitLab", "Bitbucket"],
    weight: 2,
    whyItMatters: "Hosts code repositories, pull request reviews, and automated team workflows."
  },
  {
    canonical: "Docker",
    aliases: ["Docker", "Docker Compose"],
    weight: 4,
    whyItMatters: "Packages applications and dependencies into consistent, portable containers."
  },
  {
    canonical: "Kubernetes",
    aliases: ["Kubernetes", "K8s"],
    weight: 4,
    whyItMatters: "Orchestrates container scaling, deployments, and resilience in cloud environments."
  },
  {
    canonical: "AWS",
    aliases: ["AWS", "Amazon Web Services"],
    weight: 5,
    whyItMatters: "Dominant cloud platform for hosting compute, storage, databases, and serverless workloads."
  },
  {
    canonical: "Azure",
    aliases: ["Azure", "Microsoft Azure"],
    weight: 4,
    whyItMatters: "Major cloud platform used across enterprise deployments and managed services."
  },
  {
    canonical: "GCP",
    aliases: ["GCP", "Google Cloud", "Google Cloud Platform"],
    weight: 4,
    whyItMatters: "Cloud platform widely used for Kubernetes, data analytics, and AI infrastructure."
  },
  {
    canonical: "CI/CD",
    aliases: ["CI/CD", "CI CD", "CICD", "Continuous Integration", "Continuous Deployment", "GitHub Actions", "Jenkins"],
    weight: 4,
    whyItMatters: "Automates testing and deployment pipelines to ship reliable updates faster."
  },
  {
    canonical: "Linux",
    aliases: ["Linux", "Ubuntu", "Unix", "Bash", "Shell Scripting"],
    weight: 3,
    whyItMatters: "Standard operating environment for cloud servers, containers, and DevOps workflows."
  },

  // Engineering Foundations, Testing & Data/AI
  {
    canonical: "Unit Testing",
    aliases: ["Unit Testing", "Unit Tests", "Automated Testing", "Jest", "PyTest", "JUnit", "Vitest", "Mocha"],
    weight: 3,
    whyItMatters: "Verifies code behaviour early and prevents regressions during future changes."
  },
  {
    canonical: "Data Structures & Algorithms",
    aliases: ["Data Structures & Algorithms", "Data Structures and Algorithms", "Data Structures", "DSA", "Algorithms"],
    weight: 5,
    whyItMatters: "Underpins efficient problem solving, time/space optimisation, and technical interviews."
  },
  {
    canonical: "Object-Oriented Programming",
    aliases: ["Object-Oriented Programming", "Object Oriented Programming", "OOP", "OOPS"],
    weight: 3,
    whyItMatters: "Organises complex code into modular, maintainable classes and abstractions."
  },
  {
    canonical: "System Design",
    aliases: ["System Design", "Microservices", "Distributed Systems"],
    weight: 4,
    whyItMatters: "Guides scalable architecture choices for reliability, caching, and service boundaries."
  },
  {
    canonical: "Machine Learning",
    aliases: ["Machine Learning", "ML"],
    weight: 4,
    whyItMatters: "Builds predictive models and data-driven features from historical datasets."
  },
  {
    canonical: "TensorFlow",
    aliases: ["TensorFlow", "Tensor Flow"],
    weight: 3,
    whyItMatters: "Popular framework for training and deploying deep learning models."
  },
  {
    canonical: "PyTorch",
    aliases: ["PyTorch", "Py Torch"],
    weight: 3,
    whyItMatters: "Flexible deep learning library widely adopted in research and production AI."
  },
  {
    canonical: "Pandas",
    aliases: ["Pandas"],
    weight: 3,
    whyItMatters: "Core Python library for cleaning, transforming, and analysing tabular datasets."
  },
  {
    canonical: "NumPy",
    aliases: ["NumPy", "Numpy"],
    weight: 3,
    whyItMatters: "Provides fast numerical arrays and mathematical operations for Python data workflows."
  },

  // Collaboration & Design
  {
    canonical: "Agile / Scrum",
    aliases: ["Agile", "Scrum", "Kanban"],
    weight: 3,
    whyItMatters: "Iterative delivery practices used by engineering teams to plan and ship features."
  },
  {
    canonical: "Figma",
    aliases: ["Figma"],
    weight: 2,
    whyItMatters: "Collaborative design tool used to inspect UI specs, tokens, and prototypes."
  },
  {
    canonical: "UI/UX Design",
    aliases: ["UI/UX", "UI UX", "UX Design", "UI Design", "User Experience"],
    weight: 2,
    whyItMatters: "Improves usability, visual hierarchy, and user satisfaction in product interfaces."
  },
  {
    canonical: "Problem Solving",
    aliases: ["Problem Solving", "Problem-Solving", "Analytical Skills"],
    weight: 2,
    whyItMatters: "Demonstrates structured debugging and trade-off evaluation on unfamiliar challenges."
  },
  {
    canonical: "Communication",
    aliases: ["Communication", "Communication Skills", "Written Communication", "Verbal Communication"],
    weight: 2,
    whyItMatters: "Helps align across engineering, design, and stakeholders through clear documentation."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SKILL_DICTIONARY };
}
if (typeof globalThis !== "undefined") {
  globalThis.SKILL_DICTIONARY = SKILL_DICTIONARY;
}
if (typeof window !== "undefined") {
  window.SKILL_DICTIONARY = SKILL_DICTIONARY;
}
