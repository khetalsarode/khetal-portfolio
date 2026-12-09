export const profile = {
  name: "Khetal Sarode",
  firstName: "Khetal",
  lastName: "Sarode",
  title: "Python Developer",
  tagline:
    "Python developer with 5+ years building reliable web applications, REST APIs, and data workflows across Flask, Django, React, and MySQL.",
  location: "Mumbai, India",
  experienceYears: "5+",
  email: "khetalsarode@gmail.com",
  phone: "+91 83907 40428",
  links: {
    linkedin: "https://www.linkedin.com/in/khetal-sarode-3b0a80118/",
    github: "https://github.com/khetalsarode",
  },
  about: [
    "I design and deliver production web systems end to end — database schemas, backend services, REST APIs, and React interfaces — with a focus on clarity and maintainability.",
    "Currently at Shivaami Cloud Services, I own full-stack delivery for Python applications. Previously at 3i Infotech I built Flask services and MySQL-backed features with cross-functional teams.",
    "I also hold a C-DAC Post Graduate Diploma in Big Data and Analytics, which informs how I approach data processing, automation, and insight-driven product work.",
  ],
  highlights: [
    { label: "Experience", value: "5+ years" },
    { label: "Core stack", value: "Python · APIs · React" },
    { label: "Location", value: "Mumbai" },
  ],
  experience: [
    {
      company: "Shivaami Cloud Services",
      role: "Python Developer",
      period: "Feb 2024 — Present",
      location: "Mumbai, India",
      bullets: [
        "Build and maintain web applications with Python, Flask, and Django.",
        "Design MySQL schemas and extend REST APIs for front-end and back-end communication.",
        "Deliver React UI with modern packages and define end-to-end application workflows.",
        "Write clean, reusable code aligned with team standards and production practices.",
      ],
    },
    {
      company: "3i Infotech Ltd.",
      role: "Engineer — Software Development",
      period: "Dec 2021 — Feb 2024",
      location: "Navi Mumbai, India",
      bullets: [
        "Delivered Flask-based web applications with cross-functional teams.",
        "Implemented MySQL schemas and RESTful services for product features.",
        "Improved maintainability through reusable Python modules and practical engineering habits.",
      ],
    },
    {
      company: "3i Infotech Ltd.",
      role: "Executive Trainee",
      period: "Jul 2021 — Dec 2021",
      location: "Mumbai, India",
      bullets: [
        "Built foundational delivery skills across software development and collaboration.",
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
        "Customer behavior analysis for a US e-commerce electronics retailer using Python data workflows and machine-learning techniques.",
      stack: ["Python", "Pandas", "NumPy", "ML"],
      href: "https://github.com/khetalsarode/Customer-Analytics-using-Python",
    },
    {
      name: "Global Trade Analysis in Tableau",
      description:
        "Interactive dashboards covering commodities, countries, years, and trade volume to support a new global trade and logistics unit.",
      stack: ["Tableau", "Analytics", "Dashboards"],
      href: "https://github.com/khetalsarode/GlobalTradeAnalysis-in-Tableau",
    },
    {
      name: "Telecom Churn Prediction",
      description:
        "Logistic regression model identifying loyalty drivers and churn risk in a competitive telecom market.",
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
