export interface Course {
  slug: string
  title: string
  shortDescription: string
  description: string
  level: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  price: number
  mode: string
  category: string
  icon: string
  outcomes: string[]
  syllabus: { title: string; topics: string[] }[]
  tools: string[]
  certification: string
  careerBenefits: string[]
  faq: { question: string; answer: string }[]
}

export const courses: Course[] = [
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence (AI)",
    shortDescription:
      "Master the fundamentals of AI, machine learning, and deep learning to build intelligent systems that solve real-world problems.",
    description:
      "Dive deep into the world of Artificial Intelligence. From foundational concepts to advanced neural networks, this course equips you with the skills to design, train, and deploy AI models. Work on hands-on projects using Python, TensorFlow, and real-world datasets.",
    level: "Intermediate",
    duration: "16 weeks",
    price: 500000,
    mode: "Online / Instructor-led",
    category: "Data & AI",
    icon: "Brain",
    outcomes: [
      "Understand core AI and ML algorithms",
      "Build and train neural networks",
      "Implement NLP and computer vision models",
      "Deploy AI models to production",
      "Work with real-world datasets and tools",
    ],
    syllabus: [
      {
        title: "Introduction to AI & Python",
        topics: ["History of AI", "Python for AI", "NumPy & Pandas", "Data preprocessing"],
      },
      {
        title: "Machine Learning Fundamentals",
        topics: ["Supervised learning", "Unsupervised learning", "Model evaluation", "Feature engineering"],
      },
      {
        title: "Deep Learning & Neural Networks",
        topics: ["Neural network architecture", "CNNs", "RNNs & LSTMs", "Transfer learning"],
      },
      {
        title: "NLP & Computer Vision",
        topics: ["Text processing", "Sentiment analysis", "Image classification", "Object detection"],
      },
      {
        title: "AI in Production",
        topics: ["Model optimization", "MLOps basics", "API deployment", "Ethics in AI"],
      },
    ],
    tools: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "Jupyter", "Google Colab"],
    certification: "MXC Academy Certified AI Practitioner",
    careerBenefits: [
      "AI/ML Engineer roles at top tech companies",
      "Data Scientist positions",
      "Research opportunities in AI labs",
      "Average salary: ₦15,000,000+/year",
    ],
    faq: [
      { question: "Do I need prior programming experience?", answer: "Basic Python knowledge is recommended. We provide a Python refresher module at the start of the course." },
      { question: "What projects will I work on?", answer: "You will build a chatbot, image classifier, recommendation system, and a capstone project of your choice." },
      { question: "Is this course self-paced?", answer: "This course is instructor-led with live sessions, but recordings are available for review." },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    shortDescription:
      "Learn to protect systems, networks, and data from cyber threats with industry-standard security practices and tools.",
    description:
      "Become a cybersecurity professional equipped to defend against modern threats. This course covers network security, ethical hacking, incident response, and compliance frameworks used by leading organizations worldwide.",
    level: "Intermediate",
    duration: "14 weeks",
    price: 450000,
    mode: "Online / Instructor-led",
    category: "Security",
    icon: "Shield",
    outcomes: [
      "Identify and mitigate security vulnerabilities",
      "Perform penetration testing",
      "Implement network security protocols",
      "Respond to security incidents",
      "Understand compliance frameworks",
    ],
    syllabus: [
      {
        title: "Security Fundamentals",
        topics: ["CIA triad", "Threat landscape", "Security policies", "Risk assessment"],
      },
      {
        title: "Network Security",
        topics: ["Firewalls & IDS", "VPNs", "Network monitoring", "Wireless security"],
      },
      {
        title: "Ethical Hacking",
        topics: ["Reconnaissance", "Vulnerability scanning", "Exploitation", "Post-exploitation"],
      },
      {
        title: "Incident Response",
        topics: ["Incident handling", "Digital forensics", "Malware analysis", "Recovery procedures"],
      },
      {
        title: "Compliance & Governance",
        topics: ["GDPR", "ISO 27001", "NIST framework", "Security auditing"],
      },
    ],
    tools: ["Kali Linux", "Wireshark", "Metasploit", "Nmap", "Burp Suite", "Splunk"],
    certification: "MXC Academy Certified Cybersecurity Specialist",
    careerBenefits: [
      "Cybersecurity Analyst positions",
      "Penetration Tester roles",
      "Security Consultant opportunities",
      "Average salary: ₦12,000,000+/year",
    ],
    faq: [
      { question: "Do I need a technical background?", answer: "Basic networking knowledge is helpful but not required. We cover fundamentals in the first module." },
      { question: "Will I get hands-on lab experience?", answer: "Yes, you will have access to virtual labs for penetration testing and security analysis." },
      { question: "Is this course aligned with any certifications?", answer: "The curriculum aligns with CompTIA Security+ and CEH exam objectives." },
    ],
  },
  {
    slug: "frontend-development",
    title: "Frontend Development",
    shortDescription:
      "Build beautiful, responsive, and interactive web applications using modern frontend technologies and frameworks.",
    description:
      "Master the art of frontend development from HTML basics to advanced React applications. Learn to create stunning user interfaces, manage application state, and build performant web apps that users love.",
    level: "Beginner",
    duration: "12 weeks",
    price: 400000,
    mode: "Online / Self-paced",
    category: "Development",
    icon: "Monitor",
    outcomes: [
      "Build responsive websites with HTML, CSS, and JavaScript",
      "Create dynamic UIs with React",
      "Manage state with modern patterns",
      "Implement accessibility best practices",
      "Deploy production-ready applications",
    ],
    syllabus: [
      {
        title: "HTML & CSS Mastery",
        topics: ["Semantic HTML", "Flexbox & Grid", "Responsive design", "CSS animations"],
      },
      {
        title: "JavaScript Deep Dive",
        topics: ["ES6+ features", "DOM manipulation", "Async programming", "Error handling"],
      },
      {
        title: "React Fundamentals",
        topics: ["Components & JSX", "State & Props", "Hooks", "Context API"],
      },
      {
        title: "Advanced React & Tooling",
        topics: ["Next.js", "TypeScript", "Testing", "Performance optimization"],
      },
    ],
    tools: ["VS Code", "React", "Next.js", "TypeScript", "Tailwind CSS", "Git"],
    certification: "MXC Academy Certified Frontend Developer",
    careerBenefits: [
      "Frontend Developer roles",
      "UI Engineer positions",
      "Freelance web development",
      "Average salary: ₦10,000,000+/year",
    ],
    faq: [
      { question: "Is this suitable for complete beginners?", answer: "Absolutely! We start from the basics and progressively build up to advanced concepts." },
      { question: "What will I build in this course?", answer: "You will build a portfolio site, a task manager app, an e-commerce frontend, and a capstone project." },
      { question: "Do I need to know any programming language?", answer: "No prior programming experience is needed. We teach everything from scratch." },
    ],
  },
  {
    slug: "backend-development",
    title: "Backend Development",
    shortDescription:
      "Design and build scalable server-side applications, APIs, and databases that power modern web applications.",
    description:
      "Learn to architect robust backend systems using Node.js, Express, and databases. Master API design, authentication, cloud deployment, and the principles that make backend systems reliable and scalable.",
    level: "Intermediate",
    duration: "14 weeks",
    price: 450000,
    mode: "Online / Instructor-led",
    category: "Development",
    icon: "Server",
    outcomes: [
      "Build RESTful and GraphQL APIs",
      "Design and manage databases",
      "Implement authentication and authorization",
      "Deploy to cloud platforms",
      "Write clean, testable server-side code",
    ],
    syllabus: [
      {
        title: "Node.js & Express",
        topics: ["Node.js runtime", "Express framework", "Middleware", "Error handling"],
      },
      {
        title: "Databases & ORMs",
        topics: ["PostgreSQL", "MongoDB", "Prisma ORM", "Database design"],
      },
      {
        title: "API Design & Auth",
        topics: ["REST principles", "GraphQL", "JWT authentication", "OAuth 2.0"],
      },
      {
        title: "Cloud & DevOps Basics",
        topics: ["Docker basics", "CI/CD pipelines", "AWS deployment", "Monitoring & logging"],
      },
    ],
    tools: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Docker", "AWS"],
    certification: "MXC Academy Certified Backend Developer",
    careerBenefits: [
      "Backend Developer positions",
      "Full-stack development roles",
      "API Engineer opportunities",
      "Average salary: ₦12,000,000+/year",
    ],
    faq: [
      { question: "Should I learn frontend first?", answer: "Not necessary. This course is standalone, but knowing basic HTML/JS can be helpful for understanding API integrations." },
      { question: "Which databases will I learn?", answer: "You will work with both SQL (PostgreSQL) and NoSQL (MongoDB) databases." },
      { question: "Will I learn about cloud deployment?", answer: "Yes, the final module covers Docker, CI/CD, and deploying to AWS." },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Create user-centered designs that are beautiful, intuitive, and drive engagement through research-backed design decisions.",
    description:
      "Learn the complete UI/UX design process from user research to high-fidelity prototypes. Master industry tools like Figma, understand design systems, and build a portfolio that showcases your design thinking.",
    level: "Beginner",
    duration: "10 weeks",
    price: 350000,
    mode: "Online / Self-paced",
    category: "Design",
    icon: "Palette",
    outcomes: [
      "Conduct user research and usability testing",
      "Create wireframes and prototypes",
      "Design accessible and inclusive interfaces",
      "Build and maintain design systems",
      "Present and defend design decisions",
    ],
    syllabus: [
      {
        title: "UX Foundations",
        topics: ["Design thinking", "User research", "Personas & journeys", "Information architecture"],
      },
      {
        title: "UI Design Principles",
        topics: ["Typography", "Color theory", "Layout & spacing", "Visual hierarchy"],
      },
      {
        title: "Prototyping & Figma",
        topics: ["Wireframing", "High-fidelity mockups", "Interactive prototypes", "Design handoff"],
      },
      {
        title: "Design Systems & Portfolio",
        topics: ["Component libraries", "Design tokens", "Responsive design", "Portfolio building"],
      },
    ],
    tools: ["Figma", "FigJam", "Adobe XD", "Maze", "Notion", "Lottie"],
    certification: "MXC Academy Certified UI/UX Designer",
    careerBenefits: [
      "UI/UX Designer roles",
      "Product Designer positions",
      "Design Consultant opportunities",
      "Average salary: ₦8,000,000+/year",
    ],
    faq: [
      { question: "Do I need to know how to code?", answer: "No coding skills are required. This course focuses entirely on design principles and tools." },
      { question: "Will I build a portfolio?", answer: "Yes! You will complete 4 design projects that form your professional portfolio." },
      { question: "What tools do I need?", answer: "A computer with internet access. Figma is free and browser-based." },
    ],
  },
  {
    slug: "devops-engineering",
    title: "DevOps Engineering",
    shortDescription:
      "Bridge development and operations with automation, CI/CD pipelines, and cloud infrastructure management.",
    description:
      "Master the DevOps lifecycle from code to production. Learn to automate workflows, manage infrastructure as code, implement monitoring, and ensure reliable software delivery at scale.",
    level: "Advanced",
    duration: "16 weeks",
    price: 550000,
    mode: "Online / Instructor-led",
    category: "Operations",
    icon: "GitBranch",
    outcomes: [
      "Set up CI/CD pipelines",
      "Manage cloud infrastructure with IaC",
      "Containerize applications with Docker & Kubernetes",
      "Implement monitoring and alerting",
      "Automate deployment workflows",
    ],
    syllabus: [
      {
        title: "DevOps Culture & Linux",
        topics: ["DevOps principles", "Linux administration", "Shell scripting", "Version control"],
      },
      {
        title: "Containers & Orchestration",
        topics: ["Docker", "Docker Compose", "Kubernetes", "Helm charts"],
      },
      {
        title: "CI/CD & Automation",
        topics: ["GitHub Actions", "Jenkins", "Terraform", "Ansible"],
      },
      {
        title: "Cloud & Monitoring",
        topics: ["AWS/GCP services", "Prometheus & Grafana", "Log management", "Incident response"],
      },
    ],
    tools: ["Docker", "Kubernetes", "Terraform", "Jenkins", "AWS", "Prometheus"],
    certification: "MXC Academy Certified DevOps Engineer",
    careerBenefits: [
      "DevOps Engineer positions",
      "Site Reliability Engineer roles",
      "Cloud Architect opportunities",
      "Average salary: ₦18,000,000+/year",
    ],
    faq: [
      { question: "What prerequisites are needed?", answer: "Basic programming knowledge and familiarity with Linux command line is recommended." },
      { question: "Will I work with real cloud services?", answer: "Yes, you will use AWS free tier accounts for hands-on labs and projects." },
      { question: "Is Kubernetes covered in depth?", answer: "Yes, we dedicate a full module to container orchestration with Kubernetes." },
    ],
  },
  {
    slug: "product-design",
    title: "Product Design",
    shortDescription:
      "Learn to design digital products from concept to launch, combining strategy, research, and visual design.",
    description:
      "Go beyond UI/UX to understand the full product design lifecycle. Learn to align business goals with user needs, create product strategies, and lead design processes that deliver impactful digital products.",
    level: "Intermediate",
    duration: "12 weeks",
    price: 450000,
    mode: "Online / Self-paced",
    category: "Design",
    icon: "Layers",
    outcomes: [
      "Define product vision and strategy",
      "Conduct market and competitor analysis",
      "Design end-to-end product experiences",
      "Collaborate with cross-functional teams",
      "Measure and iterate on product success",
    ],
    syllabus: [
      {
        title: "Product Thinking",
        topics: ["Product strategy", "Market research", "Problem framing", "Value propositions"],
      },
      {
        title: "Design Process",
        topics: ["Design sprints", "Rapid prototyping", "A/B testing", "Iterative design"],
      },
      {
        title: "Visual & Interaction Design",
        topics: ["Brand identity", "Motion design", "Micro-interactions", "Responsive patterns"],
      },
      {
        title: "Product Launch & Growth",
        topics: ["Launch strategies", "Analytics & metrics", "Growth design", "Stakeholder management"],
      },
    ],
    tools: ["Figma", "Miro", "Amplitude", "Hotjar", "Jira", "Notion"],
    certification: "MXC Academy Certified Product Designer",
    careerBenefits: [
      "Product Designer roles",
      "Design Lead positions",
      "Startup product roles",
      "Average salary: ₦10,000,000+/year",
    ],
    faq: [
      { question: "How is this different from UI/UX Design?", answer: "Product Design focuses more on strategy, business alignment, and the full product lifecycle, while UI/UX focuses on interface and experience design." },
      { question: "Do I need design experience?", answer: "Basic design knowledge is helpful but not required. We teach all necessary skills." },
      { question: "Will I work on real products?", answer: "Yes, you will design a product from scratch as your capstone project." },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDescription:
      "Master digital marketing strategies including SEO, social media, content marketing, and paid advertising.",
    description:
      "Learn to plan, execute, and measure digital marketing campaigns that drive results. From SEO to social media, content marketing to paid ads, this course gives you the complete toolkit for modern marketing.",
    level: "Beginner",
    duration: "10 weeks",
    price: 350000,
    mode: "Online / Self-paced",
    category: "Marketing",
    icon: "TrendingUp",
    outcomes: [
      "Develop comprehensive marketing strategies",
      "Optimize websites for search engines",
      "Create engaging social media campaigns",
      "Run and optimize paid ad campaigns",
      "Analyze marketing performance data",
    ],
    syllabus: [
      {
        title: "Marketing Fundamentals",
        topics: ["Digital landscape", "Marketing funnels", "Buyer personas", "Content strategy"],
      },
      {
        title: "SEO & Content Marketing",
        topics: ["On-page SEO", "Technical SEO", "Blog strategy", "Content distribution"],
      },
      {
        title: "Social Media & Email",
        topics: ["Platform strategies", "Community building", "Email automation", "Influencer marketing"],
      },
      {
        title: "Paid Ads & Analytics",
        topics: ["Google Ads", "Meta Ads", "Google Analytics", "ROI optimization"],
      },
    ],
    tools: ["Google Analytics", "SEMrush", "Mailchimp", "Canva", "Meta Business Suite", "HubSpot"],
    certification: "MXC Academy Certified Digital Marketer",
    careerBenefits: [
      "Digital Marketing Manager roles",
      "SEO Specialist positions",
      "Social Media Manager opportunities",
      "Average salary: ₦7,000,000+/year",
    ],
    faq: [
      { question: "Is this course technical?", answer: "No, this course is designed for non-technical learners. No coding or technical background needed." },
      { question: "Will I manage real campaigns?", answer: "Yes, you will create and optimize campaigns using real platforms with practice budgets." },
      { question: "Can I freelance after this course?", answer: "Absolutely! Many graduates start freelance marketing businesses after completing the course." },
    ],
  },
]

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug)
}
