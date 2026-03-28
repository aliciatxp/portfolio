export const EXPERIENCE = [
  {
    date: "Aug 2025 – Dec 2025",
    badge: "Kuok Group",
    badgeColor: "var(--accent1)",
    role: "Data Analyst Intern",
    company: "Kuok Group Singapore",
    bullets: [
      "Built Power BI dashboards analysing maritime procurement, resource utilisation, and insurance claims data from Azure Synapse, improving cross-team visibility into operational risks and resource allocation.",
      "Identified dozens of high-risk vendor pricing anomalies by developing automated anomaly detection models, enabling procurement teams to flag irregular transactions and initiate data quality improvements.",
      "Developed and optimised SQL views in Azure Synapse to consolidate SAP datasets, improving query performance and dashboard responsiveness while validating business logic with stakeholders.",
    ],
  },
  {
    date: "May 2025 – Aug 2025",
    badge: "URA",
    badgeColor: "var(--accent3)",
    role: "Data Management Intern",
    company: "Urban Redevelopment Authority",
    bullets: [
      "Cleaned and standardised national-scale geospatial datasets and performed CAD-to-GIS conversions in ArcGIS, improving spatial data accuracy through topology checks and geometric corrections. Incorporated ArcPy scripts to automate centreline creation and polygon width measurement for identifying potential road carriageway widening areas.",
      "Conducted geospatial analysis using GeoPandas and developed reusable Python functions to extract data for dashboard visualisations filtered by planning area and housing type; supported dashboard prototyping in Figma to visualise urban accessibility metrics.",
      "Generated walkability insights by analysing spatial buffers using Network Analyst and Euclidean methods, and strengthened team capability by creating ArcGIS tutorials and documentation.",
    ],
  },
  {
    date: "Jan 2025 – May 2025",
    badge: "CDG",
    badgeColor: "var(--accent2)",
    role: "Data Analyst Intern",
    company: "ComfortDelGro",
    bullets: [
      "Conducted pricing and competitor fare analyses using SQL, Python, and Power BI across major ride-hailing platforms, identifying demand peaks and pricing elasticity to inform strategic fare adjustments.",
      "Led booking pattern and user journey studies across millions of records using Microsoft Fabric, uncovering behavioural trends and operational inefficiencies that informed product enhancements for the Zig app.",
      "Analysed millions of ride-hailing records to identify driver behaviour patterns, building predictive and clustering models that segmented drivers by performance and informed targeted operational strategies to improve fleet efficiency.",
      "Developed simulation and validation algorithms with spatial constraints and vendor data scraping to ensure pricing fairness and improve operational reporting reliability.",
    ],
  },
];

export const PROJECTS = [
  {
    id: "01",
    emoji: "🧠",
    title: "AI-Powered Knowledge Graph for Course Recommendations",
    shortDesc:
      "A full-stack university intelligence platform — Neo4j knowledge graph, AI-powered course recommendations, and a natural-language RAG query engine, all served through a Dockerised React + Flask app.",
    fullDesc:
      "The university ecosystem — modules, students, staff, and jobs — is modelled as a Neo4j knowledge graph, with automated consistency checks to surface missing relationships and orphaned nodes. On top of this graph, a Sentence Transformers embedding model matches job descriptions to academic histories, generating personalised course recommendations with over 90% semantic relevance. Administrators can explore the graph interactively (filtering by modules, students, or staff), browse job recommendations, and query the entire knowledge base in plain English through a RAG pipeline backed by OpenAI. The whole stack — Flask API, React frontend, Neo4j — runs in Docker with a single command.",
    tech: ["Python", "Neo4j", "Sentence Transformers", "Flask", "React", "Docker", "OpenAI API"],
    color: "var(--accent1)",
    pillBg: "rgba(255,95,46,0.1)",
    numColor: "rgba(255,95,46,0.1)",
    numColorHover: "rgba(255,95,46,0.2)",
    links: [
      { type: "github", label: "GitHub", url: "https://github.com/junyangliao/DSA3101--Data-Dynamos" },
    ],
    images: [
      {
        label: "Dashboard",
        description: "AI-Powered Knowledge Graph admin dashboard overview",
        src: "./images/projects/dashboard.png",
      },
      {
        label: "Interactive Graph",
        description: "Knowledge graph view of Modules / Students / Staff",
        src: "./images/projects/interactive-graph.png",
      },
      {
        label: "Job Recommendation",
        description: "Job recommendation engine page",
        src: "./images/projects/job-recommendation.png",
      },
      {
        label: "RAG Query Engine",
        description: "Natural language query interface",
        src: "./images/projects/rag-query.png",
      },
      {
        label: "Flowchart",
        description: "Job recommendation engine architecture flowchart",
        src: "./images/projects/flowchart.png",
      },
    ],
    highlight: true,
  },
  {
    id: "02",
    emoji: "💳",
    title: "Credit Card Approval Prediction",
    shortDesc:
      "End-to-end ML pipeline predicting credit card approvals with SMOTE-NC oversampling, PCA, and multiple classifiers optimised for recall via GridSearchCV with LIME interpretability.",
    fullDesc:
      "The raw dataset is heavily imbalanced, so SMOTE-NC was used to synthesise minority class samples before training — preserving both continuous and categorical feature distributions. Features were transformed with one-hot and ordinal encoding, then reduced with PCA to address multicollinearity. Three classifiers were benchmarked — Logistic Regression, Decision Tree, and Random Forest — each tuned with GridSearchCV optimising for recall, since false negatives (wrongly rejecting applicants) carry higher real-world cost. LIME was used post-hoc to explain individual predictions, making the model's decisions interpretable rather than a black box. The trained model is deployed as an interactive Streamlit app — try it live with the Streamlit live demo below :)",
    tech: ["Python", "scikit-learn", "SMOTE-NC", "PCA", "GridSearchCV", "LIME", "Streamlit"],
    color: "var(--accent2)",
    pillBg: "rgba(255,209,102,0.1)",
    numColor: "rgba(255,209,102,0.1)",
    numColorHover: "rgba(255,209,102,0.22)",
    links: [
      { type: "github",    label: "GitHub",    url: "https://github.com/aliciatxp/credit-card-approval" },
      { type: "streamlit", label: "Streamlit", url: "https://credit-card-approval-aliciatxp.streamlit.app/" },
    ],
    images: [],
    demo: "https://credit-card-approval-aliciatxp.streamlit.app/?embed=true",
  },
  {
    id: "03",
    emoji: "🃏",
    title: "Pokémon Card Receipt Pipeline",
    shortDesc:
      "A personal automation tool that scrapes Japanese Pokémon card order receipts, translates them with an LLM, converts JPY to SGD with Mastercard / Visa rates, and logs everything to Google Sheets.",
    fullDesc:
      "Buying Pokémon cards from Japanese sites means receipts in Japanese, prices in JPY, and the tedious job of manually logging every purchase. This pipeline automates the whole thing: it scrapes order receipts, feeds the Japanese card names to an LLM for translation (no external translation API — the model handles it natively and more accurately for niche card names), fetches live JPY→SGD exchange rates and factors in bank spread and transaction fees, then writes a clean structured row to a Google Sheet. Built entirely for personal use, but a good example of gluing together web scraping, LLM calls, a currency API, and the Google Sheets API into a practical end-to-end workflow.",
    tech: ["Python", "Web Scraping", "LLM Translation", "Google Sheets API"],
    color: "var(--accent3)",
    pillBg: "rgba(6,214,160,0.1)",
    numColor: "rgba(6,214,160,0.1)",
    numColorHover: "rgba(6,214,160,0.22)",
    links: [
      { type: "github", label: "GitHub", url: "https://github.com/aliciatxp/pokemon-pipeline" },
    ],
    images: [
      {
        label: "Before — Japanese Receipt",
        description: "Raw order receipt scraped from Japanese e-commerce site",
        src: "./images/projects/pkm-before.jpg",
      },
      {
        label: "After — Google Sheet",
        description: "Translated, converted, and logged automatically to Google Sheets",
        src: "./images/projects/pkm-after.jpg",
      },
    ],
  },
];

export const SKILLS = [
  { icon: "🐍", title: "Languages",    accent: "var(--accent1)", tags: ["Python", "SQL", "JavaScript", "R"] },
  { icon: "📊", title: "Analytics & BI", accent: "var(--accent2)", tags: ["Power BI", "Azure Synapse", "Microsoft Fabric", "Figma"] },
  { icon: "🗺️", title: "Geospatial",   accent: "var(--accent3)", tags: ["ArcGIS", "ArcPy", "GeoPandas", "Network Analyst"] },
  { icon: "🤖", title: "ML & AI",       accent: "var(--accent4)", tags: ["scikit-learn", "Sentence Transformers", "SMOTE", "LIME", "OpenAI API"] },
  { icon: "⚙️", title: "Engineering",  accent: "var(--accent5)", tags: ["Neo4j", "Flask", "React", "Docker", "Google Sheets API"] },
];

export const NAV_LINKS = [
  { id: "experience", label: "Experience" },
  { id: "projects",   label: "Projects" },
  { id: "skills",     label: "Skills" },
  { id: "education",  label: "Education" },
  { id: "contact",    label: "Contact" },
];

// Resolves CSS variable names to hex for inline styles
export const ACCENT_HEX = {
  "var(--accent1)": "#ff5f2e",
  "var(--accent2)": "#ffd166",
  "var(--accent3)": "#06d6a0",
  "var(--accent4)": "#a78bfa",
  "var(--accent5)": "#38bdf8",
};