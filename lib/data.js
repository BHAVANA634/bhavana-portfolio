
// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'BHAVANA P',
  title: 'Data Analyst',
  location: 'Kerala, India',
  availability: 'Open to opportunities across India',
  intro:
    'Aspiring Data Analyst with an academic background in Commerce and Finance and hands-on experience in data cleaning, exploratory data analysis, data visualization, and machine learning. Skilled in Python, SQL, Excel, Power BI, and Tableau, with practical experience in developing analytical dashboards and predictive applications. Completed training in Data Analytics with Generative AI, with an interest in applying data-driven approaches to solve business problems.',
  email: 'bhavanabav123@gmail.com',
  phone: '7034622850',
  phoneHref: '+917034622850',
  linkedin: 'https://www.linkedin.com/in/bhavana-p-17b60a336',
  linkedinLabel: 'linkedin.com/in/bhavana-p-17b60a336',
  github: 'https://github.com/BHAVANA634',
  resume: '/Bhavana_P_Resume.pdf',
};

export const nav = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['certifications', 'Certificates'],
  ['contact', 'Contact'],
];

export const about = {
  paragraphs: [
    'My work and projects have helped me develop practical skills in data analysis, data visualization, machine learning and Generative AI. I enjoy exploring datasets, identifying meaningful patterns and presenting insights through clear and effective visualizations.',
  ],
  direction:
    'Data Analyst, Junior Data Analyst, MIS / Reporting Analyst and Business Analyst roles.',
  
    interests:
  'Data Analysis, Data Visualization, Business Intelligence, Predictive Analytics and Generative AI.',

export const skills = [
  ['Programming Languages', ['Python', 'SQL', 'R']],
  [
    'Data Analysis & Visualization',
    [
      'Excel',
      'Pivot Tables',
      'Lookup Functions',
      'Charts',
      'Dashboards',
      'Power BI',
      'Power Query',
      'DAX',
      'Data Modelling',
      'Tableau',
    ],
  ],
  ['Python Libraries', ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn']],
  ['Databases', ['PostgreSQL']],
  ['Machine Learning & Deep Learning', ['Machine Learning', 'ANN', 'RNN', 'LSTM']],
  [
    'NLP & Text Processing',
    [
      'NLP',
      'Text Preprocessing',
      'Tokenization',
      'Stemming',
      'Lemmatization',
      'POS Tagging',
      'NER',
      'TF-IDF',
      'Word2Vec',
      'GloVe',
      'BERT',
    ],
  ],
  [
    'Generative AI',
    [
      'LLMs',
      'Prompt Engineering',
      'LangChain',
      'LangGraph',
      'RAG',
      'Chatbot Development',
    ],
  ],
  ['Tools & Other', ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code', 'Web Scraping']],
];

export const projects = [
  {
    title: 'Customer Churn Prediction & Lifetime Value Engine',
    intro:
      'A team project using the Telco Customer Churn dataset to explore customer churn patterns and build machine learning models.',
    details: [
      'Worked as part of a four-member team.',
      'Performed data cleaning and preprocessing.',
      'Explored customer churn patterns through exploratory data analysis.',
      'Implemented and compared Logistic Regression, Random Forest and XGBoost models.',
      'Used SQL and PostgreSQL for data querying and Metabase for dashboard visualization.',
    ],
    tools: [
      'Python',
      'Pandas',
      'NumPy',
      'SQL',
      'PostgreSQL',
      'Scikit-learn',
      'XGBoost',
      'Metabase',
    ],
  },
  {
    title: 'Urban Bicycle Demand Forecasting & Analytics',
    intro:
      'A data analytics and machine learning project focused on understanding bicycle rental patterns and predicting demand.',
    details: [
      'Performed data cleaning and exploratory data analysis.',
      'Analyzed patterns and trends in bicycle rental demand.',
      'Implemented machine learning models including Linear Regression, Random Forest, KNN and Decision Tree.',
      'Created an Excel dashboard to present key insights and visualizations.',
    ],
    tools: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Machine Learning',
      'Excel',
      'Jupyter Notebook',
    ],
  },
  {
    title: 'AI Resolution and Human Escalation Chatbot',
    intro:
      'A machine learning-based chatbot project focused on predicting whether a customer query can be resolved automatically or needs human assistance.',
    details: [
      'Worked with data preprocessing and analysis using Python libraries.',
      'Applied machine learning techniques for resolution and human escalation prediction.',
      'Used Power BI to visualize and present project insights.',
    ],
    tools: [
      'Python',
      'Pandas',
      'Machine Learning',
      'Power BI',
    ],
  },
  {
    title: 'Financial Literacy AI Assistant using RAG',
    intro:
      'A Retrieval-Augmented Generation (RAG) application that answers financial literacy questions using RBI resources.',
    details: [
      'Used RBI Financial Awareness Messages (FAME) PDF and RBI Financial Education website as knowledge sources.',
      'Implemented document-based and website-based retrieval.',
      'Used LangGraph to support fallback from PDF retrieval to website retrieval when the answer was not found in the PDF.',
      'Generated context-based answers and displayed source information.',
      'Indicated when the requested information was not available in the selected sources.',
    ],
    tools: [
      'Python',
      'Google Colab',
      'LangChain',
      'LangGraph',
      'ChromaDB',
      'HuggingFace MiniLM',
      'Qwen 2.5 (0.5B)',
      'RAG',
    ],
  },
];

// Retained for compatibility with any other component using the original export.
export const project = projects[0];

export const internship = {
  role: 'Data Analytics Intern',
  org: 'Zaalima Development',
  period: 'May 2026 to August 2026',
  points: [
    'Worked on data cleaning and preprocessing, including missing values, duplicates and data types.',
    'Performed exploratory data analysis to identify patterns and trends.',
    'Used Python libraries including Pandas, NumPy, Matplotlib and Seaborn for data analysis and visualization.',
    'Worked with Logistic Regression, Random Forest and XGBoost models.',
    'Used SQL and PostgreSQL for data querying.',
    'Contributed to dashboards and reports for communicating insights.',
  ],
};

export const training = {
  title: 'Data Analytics with Generative AI',
  org: 'Techolas Technologies',
  period: 'Completed in 2026',
  note: 'Completed training in Data Analytics and Generative AI.',
};

export const education = [
  {
    title: 'Data Analytics with Generative AI',
    org: 'Techolas Technologies',
    year: '2026',
  },
  {
    title: 'Post Graduate Diploma in Financial Management',
    org: 'Accounts Zone',
    year: '2024',
  },
  {
    title: 'Bachelor of Commerce, Accounting and Finance',
    org: 'University of Calicut',
    year: '2021 to 2024',
  },
];

export const certifications = [
  { title: 'Data Analytics Training', org: 'Zaalima Development' },
  { title: 'Introduction to Data Concepts', org: 'IBM SkillsBuild' },
];
