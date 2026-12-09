export const profile = {
  name: "Khetal Sarode",
  firstName: "Khetal",
  lastName: "Sarode",
  title: "Python Developer",
  tagline:
    "I build reliable web applications and data workflows with Python, Django, Flask, and React — from API design to polished UI.",
  location: "Mumbai, Maharashtra, India",
  experienceYears: "5+",
  email: "khetalsarode@gmail.com",
  phone: "+91 83907 40428",
  links: {
    linkedin: "https://www.linkedin.com/in/khetal-sarode-3b0a80118/",
    github: "https://github.com/khetalsarode",
  },
  sketchImage: "/profile-sketch.jpg", // intro portrait photo
  about: [
    "I am a Python developer with 5+ years of experience delivering web applications, REST APIs, and data-processing automation for cross-functional teams.",
    "At Shivaami Cloud Services I own full-stack workflows — schema design in MySQL, backend services in Flask and Django, and React interfaces that keep product teams moving.",
    "Earlier at 3i Infotech I strengthened the same core: clean Python, relational databases, and APIs that stay maintainable under real production load. I also bring a C-DAC foundation in Big Data and analytics.",
  ],
  highlights: [
    { label: "Years building", value: "5+" },
    { label: "Focus", value: "Python · APIs · React" },
    { label: "Based in", value: "Mumbai" },
  ],
  experience: [
    {
      company: "Shivaami Cloud Services",
      role: "Python Developer",
      period: "Feb 2024 — Present",
      location: "Mumbai, India",
      bullets: [
        "Develop and maintain web applications with Python, Flask, and Django.",
        "Design MySQL schemas and extend REST APIs for front-end and back-end communication.",
        "Build React UI with modern NPM packages and define end-to-end application workflows.",
        "Ship clean, reusable code aligned with team standards and production practices.",
      ],
    },
    {
      company: "3i Infotech Ltd.",
      role: "Engineer — Software Development",
      period: "Dec 2021 — Feb 2024",
      location: "Navi Mumbai, India",
      bullets: [
        "Collaborated across teams to deliver Flask-based web applications.",
        "Implemented MySQL database schemas and RESTful services for product features.",
        "Improved code quality with reusable Python modules and practical engineering habits.",
      ],
    },
    {
      company: "3i Infotech Ltd.",
      role: "Executive Trainee",
      period: "Jul 2021 — Dec 2021",
      location: "Mumbai, India",
      bullets: [
        "Built foundational delivery skills across software development and team collaboration.",
        "Supported application development and data workflows in a production environment.",
      ],
    },
    {
      company: "KPMG India",
      role: "Data Analytics — Virtual Internship",
      period: "Jun 2020",
      location: "Remote",
      bullets: [
        "Completed data quality assessment, insight generation, and presentation workstreams.",
      ],
    },
  ],
  projects: [
    {
      name: "Customer Analytics with Python",
      description:
        "Machine-learning style customer insights for a US e-commerce electronics retailer — exploring behavior patterns from a customer database.",
      stack: ["Python", "Pandas", "NumPy", "ML"],
      href: "https://github.com/khetalsarode/Customer-Analytics-using-Python",
    },
    {
      name: "Global Trade Analysis in Tableau",
      description:
        "Interactive dashboards for commodities, countries, years, and trade volume to support a new global trade and logistics business unit.",
      stack: ["Tableau", "Analytics", "Dashboards"],
      href: "https://github.com/khetalsarode/GlobalTradeAnalysis-in-Tableau",
    },
    {
      name: "Telecom Churn Prediction",
      description:
        "Logistic regression model to understand customer loyalty drivers and reasons for churn in a competitive telecom market.",
      stack: ["Python", "Logistic Regression", "SQL"],
      href: "https://github.com/khetalsarode/TelecomChurn-with-LogisticsRegression",
    },
  ],
  skillGroups: [
    {
      title: "Languages & frameworks",
      items: ["Python", "Flask", "Django", "ReactJS", "REST APIs"],
    },
    {
      title: "Data & databases",
      items: ["MySQL", "MSSQL", "SQL", "Pandas", "NumPy", "Power BI", "Tableau"],
    },
    {
      title: "Practices & tools",
      items: ["API design", "Data automation", "PyCharm", "Jupyter", "Git"],
    },
  ],
  education: [
    {
      school: "Centre for Development of Advanced Computing (C-DAC)",
      credential: "Post Graduate Diploma — Big Data and Analytics",
      period: "2020 — 2021",
      location: "Pune, India",
    },
    {
      school: "Konkan Gyanpeeth College of Engineering",
      credential: "Bachelor of Engineering — Computer Engineering",
      period: "2015 — 2018",
      location: "Karjat, India",
    },
    {
      school: "G.H. Raisoni Polytechnic, Jalgaon",
      credential: "Diploma — Computer Science",
      period: "2012 — 2015",
      location: "Jalgaon, India",
    },
  ],
  certifications: [
    {
      name: "Perform Cloud Data Science with Azure Machine Learning",
      issuer: "Udemy",
      year: "2020",
    },
    {
      name: "Analyzing and Visualizing Data with Microsoft Power BI",
      issuer: "Udemy",
      year: "2020",
    },
    {
      name: "Business Analytics",
      issuer: "IMS Proschool",
      year: "2020",
    },
  ],
} as const;
