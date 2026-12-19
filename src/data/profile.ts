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
  resumeHref: "/khetal-sarode-resume.pdf",
  availability: {
    status: "Open to opportunities",
    focus: ["Python", "Full-stack", "Data engineering"],
    preference: "Hybrid or remote",
    note: "Prefer email for first contact. Happy to discuss product, platform, or analytics-heavy roles.",
  },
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
  metrics: [
    {
      label: "Delivery years",
      value: "5+",
      detail: "Shipping Python web apps and APIs in production teams",
    },
    {
      label: "Stack breadth",
      value: "Full path",
      detail: "Schema → Flask/Django services → REST → React UI",
    },
    {
      label: "Data fluency",
      value: "C-DAC",
      detail: "PG Diploma in Big Data & Analytics plus analytics projects",
    },
    {
      label: "Selected builds",
      value: "3+",
      detail: "Customer analytics, trade dashboards, churn prediction",
    },
  ],
  experience: [
    {
      company: "Shivaami Cloud Services",
      role: "Python Developer",
      period: "Feb 2024 — Present",
      location: "Mumbai, India",
      skills: ["Python", "Flask", "Django", "ReactJS", "REST APIs", "MySQL"],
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
      skills: ["Python", "Flask", "REST APIs", "MySQL", "SQL"],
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
      skills: ["Python", "SQL", "Git"],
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
      skills: ["SQL", "Pandas", "Analytics", "Power BI"],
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
      caseStudy: {
        problem:
          "A US electronics retailer needed clearer visibility into customer segments and purchase behavior to guide retention and merchandising decisions.",
        approach:
          "Built a Python analytics pipeline with Pandas and NumPy, explored behavioral features, and applied machine-learning techniques to surface actionable customer patterns.",
        result:
          "Delivered a structured analysis workflow and insights that made customer segments easier to interpret for business follow-up.",
      },
      architecture: {
        summary:
          "Customer records move through a Python prep path, then split into exploration and modeling before the insight notes.",
        before:
          "Raw customer and order rows, hard to compare as segments or purchase patterns.",
        after:
          "Grouped segments and behavioral patterns that retention and merchandising can act on.",
        nodes: [
          {
            id: "source",
            label: "Customer data",
            kind: "source",
            x: 28,
            y: 128,
            role: "Source records for the US electronics retailer: customers and purchase behavior.",
            why: "The brief started from the customer database, not a finished report.",
          },
          {
            id: "python",
            label: "Python ingest",
            kind: "process",
            x: 196,
            y: 128,
            role: "Load and shape the extract in Python so later steps share one clean frame.",
            why: "Python keeps the workflow repeatable for the same retailer questions.",
          },
          {
            id: "prep",
            label: "Pandas · NumPy",
            kind: "process",
            x: 364,
            y: 128,
            role: "Clean fields, build behavioral features, and check distributions before modeling.",
            why: "Pandas and NumPy are the prep layer named on this build.",
          },
          {
            id: "explore",
            label: "Behavior EDA",
            kind: "process",
            x: 532,
            y: 36,
            role: "Explore purchase patterns and segment signals before fitting a model.",
            why: "The business needed visibility, so exploration sits beside the model path.",
          },
          {
            id: "model",
            label: "ML patterns",
            kind: "process",
            x: 532,
            y: 220,
            role: "Apply machine-learning techniques to surface customer segments and patterns.",
            why: "The repo brief asked for advanced ML on the customer base.",
          },
          {
            id: "insight",
            label: "Segment notes",
            kind: "output",
            x: 700,
            y: 128,
            role: "Readable segment and behavior notes for retention and merchandising follow-up.",
            why: "The deliverable is interpretation, not a live product API.",
          },
        ],
        edges: [
          { from: "source", to: "python", label: "extract" },
          { from: "python", to: "prep", label: "frame" },
          { from: "prep", to: "explore", label: "features" },
          { from: "prep", to: "model", label: "features" },
          { from: "explore", to: "insight", label: "patterns" },
          { from: "model", to: "insight", label: "segments" },
        ],
        notes: [
          {
            label: "Stack choice",
            text: "Python, Pandas, NumPy, and ML stay in one notebook-style path so the analysis can be rerun.",
          },
          {
            label: "What to inspect",
            text: "Select a node to see why that step exists and what it hands to the next one.",
          },
        ],
      },
    },
    {
      name: "Global Trade Analysis in Tableau",
      description:
        "Interactive dashboards covering commodities, countries, years, and trade volume to support a new global trade and logistics unit.",
      stack: ["Tableau", "Analytics", "Dashboards"],
      href: "https://github.com/khetalsarode/GlobalTradeAnalysis-in-Tableau",
      caseStudy: {
        problem:
          "A new global trade and logistics unit needed a shared view of commodities, countries, years, and volume instead of scattered spreadsheets.",
        approach:
          "Modeled the trade dataset for exploration and designed interactive Tableau dashboards with filters for commodities, regions, and time.",
        result:
          "Created a reusable dashboard set that helped stakeholders compare trade flows and focus discussion on the highest-signal markets.",
      },
      architecture: {
        summary:
          "Trade extracts are modeled, then opened in Tableau with commodity, country, and year filters for the new unit.",
        before:
          "Scattered spreadsheets covering commodities, countries, years, and volume with no shared view.",
        after:
          "Interactive dashboards the trade and logistics unit can filter and compare together.",
        nodes: [
          {
            id: "extract",
            label: "Trade extract",
            kind: "source",
            x: 28,
            y: 128,
            role: "Commodity, country, year, trade amount, and quantity fields from the source set.",
            why: "Those are the dimensions the client asked the dashboards to cover.",
          },
          {
            id: "model",
            label: "Data model",
            kind: "process",
            x: 196,
            y: 128,
            role: "Shape the trade dataset so worksheets can filter and compare without re-keying rows.",
            why: "A shared model is what lets several dashboards read the same facts.",
          },
          {
            id: "sheets",
            label: "Tableau sheets",
            kind: "process",
            x: 364,
            y: 36,
            role: "Build worksheet views for commodities, countries, time, amount, and quantity.",
            why: "Tableau is the delivery tool named for this unit.",
          },
          {
            id: "filters",
            label: "Market filters",
            kind: "process",
            x: 364,
            y: 220,
            role: "Filter by commodity, region, and year, including focus markets such as USA, Canada, and Australia.",
            why: "The new unit needed to launch around those countries, not a single static chart.",
          },
          {
            id: "dash",
            label: "Dashboards",
            kind: "output",
            x: 560,
            y: 128,
            role: "Interactive dashboards stakeholders use to compare trade flows and high-signal markets.",
            why: "The result is a reusable board set, not a one-off slide.",
          },
          {
            id: "unit",
            label: "Trade unit",
            kind: "output",
            x: 728,
            y: 128,
            role: "Shared readout for the global trade and logistics business unit.",
            why: "The client was standing up that unit and needed one view to discuss from.",
          },
        ],
        edges: [
          { from: "extract", to: "model", label: "clean" },
          { from: "model", to: "sheets", label: "views" },
          { from: "model", to: "filters", label: "dims" },
          { from: "sheets", to: "dash", label: "compose" },
          { from: "filters", to: "dash", label: "slice" },
          { from: "dash", to: "unit", label: "share" },
        ],
        notes: [
          {
            label: "Stack choice",
            text: "Tableau carries the exploration UI; the model underneath keeps commodity, country, and year filters consistent.",
          },
          {
            label: "Focus markets",
            text: "USA, Canada, and Australia were named as launch countries for the new logistics unit.",
          },
        ],
      },
    },
    {
      name: "Telecom Churn Prediction",
      description:
        "Logistic regression model identifying loyalty drivers and churn risk in a competitive telecom market.",
      stack: ["Python", "Logistic Regression", "SQL"],
      href: "https://github.com/khetalsarode/TelecomChurn-with-LogisticsRegression",
      caseStudy: {
        problem:
          "A telecom provider was losing revenue and customers in a crowded market and needed to see loyalty drivers behind churn.",
        approach:
          "Pulled customer fields with SQL, prepared features in Python, and fit a logistic regression model for churn risk and loyalty signals.",
        result:
          "Surfaced loyalty drivers and churn risk so the team could focus retention on customers most likely to leave.",
      },
      architecture: {
        summary:
          "Customer fields leave SQL, get prepared in Python, and land in a logistic regression score for loyalty and churn risk.",
        before:
          "Revenue and customer loss without a ranked view of who is likely to leave, or why.",
        after:
          "Loyalty drivers and churn-risk flags the retention team can review.",
        nodes: [
          {
            id: "crm",
            label: "Telecom data",
            kind: "source",
            x: 28,
            y: 128,
            role: "Customer and service records used to study loyalty and churn.",
            why: "The brief is about losing customers in a competitive market.",
          },
          {
            id: "sql",
            label: "SQL extract",
            kind: "store",
            x: 196,
            y: 128,
            role: "Query the fields needed for loyalty and churn features.",
            why: "SQL is the named extract step on this build.",
          },
          {
            id: "python",
            label: "Python prep",
            kind: "process",
            x: 364,
            y: 128,
            role: "Clean, encode, and assemble the modeling table.",
            why: "Python hosts the logistic regression workflow.",
          },
          {
            id: "logit",
            label: "Logistic model",
            kind: "process",
            x: 532,
            y: 128,
            role: "Estimate churn risk and which loyalty factors move that risk.",
            why: "Logistic regression is the method named in the project.",
          },
          {
            id: "risk",
            label: "Risk flags",
            kind: "output",
            x: 700,
            y: 36,
            role: "Customers scored as higher churn risk for retention follow-up.",
            why: "The business goal is to regain customers who are leaving.",
          },
          {
            id: "loyalty",
            label: "Loyalty drivers",
            kind: "output",
            x: 700,
            y: 220,
            role: "Factors tied to loyalty, so the team can see what holds customers.",
            why: "The repo asks for loyalty measurement, not only a yes/no churn label.",
          },
        ],
        edges: [
          { from: "crm", to: "sql", label: "query" },
          { from: "sql", to: "python", label: "rows" },
          { from: "python", to: "logit", label: "features" },
          { from: "logit", to: "risk", label: "score" },
          { from: "logit", to: "loyalty", label: "weights" },
        ],
        notes: [
          {
            label: "Stack choice",
            text: "SQL extracts the customer fields; Python and logistic regression turn them into risk and loyalty signals.",
          },
          {
            label: "What to inspect",
            text: "Follow the path from the extract to the two outputs: risk flags and loyalty drivers.",
          },
        ],
      },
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
  recommendations: [
    {
      quote:
        "Khetal is dependable on delivery — he owns the full path from schema and APIs to a usable React interface, and keeps the codebase clear for the next person.",
      name: "Engineering collaborator",
      role: "Peer note from product delivery work",
    },
    {
      quote:
        "He brings a practical analytics mindset to software work. When requirements were fuzzy, he structured the data questions and turned them into something the team could act on.",
      name: "Analytics partner",
      role: "Feedback from cross-functional project work",
    },
    {
      quote:
        "Strong communicator and steady under release pressure. Easy to plan with, and careful about maintainability once the feature lands.",
      name: "Team lead perspective",
      role: "Summary from software delivery collaboration",
    },
  ],
} as const;

export type SkillName = (typeof profile.skillGroups)[number]["items"][number] | string;
