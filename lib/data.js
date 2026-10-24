// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Bhavana P',
  title: 'Data Analyst',
  location: 'Kerala, India',
  availability: 'Open to opportunities across India',
  intro:
    'Entry-level analyst with a Commerce and Finance background, internship experience and project work in SQL, Python, dashboards and machine learning. I turn raw data into clear, decision-ready insight.',
  email: 'bhavanabav123@gmail.com',
  phone: '7034622850',
  phoneHref: '+917034622850',
  linkedin: 'https://www.linkedin.com/in/bhavana-p-17b60a336',
  linkedinLabel: 'linkedin.com/in/bhavana-p-17b60a336',
  github: '', // TODO: paste your GitHub profile URL, e.g. 'https://github.com/your-username'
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
    'I am a B.Com graduate in Accounting and Finance with a Post Graduate Diploma in Financial Management, now building a career in data analytics.',
    'My work covers data cleaning, exploratory analysis, statistical analysis, SQL querying and dashboard development with Python, Power BI, Tableau and Metabase. I enjoy finding trends and using data to support better business decisions.',
  ],
  direction:
    'Data Analyst, Junior Data Analyst, MIS / Reporting Analyst and Business Analyst roles.',
  interests:
    'Exploratory analysis, dashboards, churn and retention analysis, and model interpretability.',
};

export const skills = [
  ['Programming and libraries', ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn']],
  ['Databases', ['SQL', 'PostgreSQL']],
  ['BI and visualization', ['Excel', 'Power BI', 'Tableau', 'Metabase', 'Power Query', 'DAX']],
  ['Machine learning', ['Classification', 'Regression', 'Clustering', 'Scikit-learn', 'XGBoost', 'SHAP']],
  ['Data analysis', ['Data cleaning', 'EDA', 'Statistical analysis', 'Feature engineering']],
  ['Tools', ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code']],
];

export const project = {
  title: 'Customer Churn Prediction & Lifetime Value Engine',
  intro:
    'An analysis of the Telco Customer Churn dataset to understand which customers leave and what shapes retention.',
  github: '', // TODO: paste the project repository URL
  tools: ['Python', 'Pandas', 'NumPy', 'SQL', 'PostgreSQL', 'Scikit-learn', 'XGBoost', 'SHAP', 'Metabase', 'Git'],
  tabs: [
    {
      label: 'Problem',
      text: 'Investigate churn patterns and retention factors in telecom customer data, so that the customers most likely to leave and the reasons behind it can be understood.',
    },
    {
      label: 'Analysis',
      list: [
        'Cleaned and preprocessed the data for analysis and modelling.',
        'Implemented Logistic Regression, Random Forest and XGBoost models.',
        'Explored model interpretability using SHAP.',
        'Queried the data with SQL and PostgreSQL.',
      ],
    },
    {
      label: 'Findings',
      text: 'The Metabase dashboard highlights higher churn among month-to-month customers and lower churn among yearly-contract customers.',
    },
    {
      label: 'My contribution',
      list: [
        'Data cleaning and preprocessing.',
        'Model implementation and interpretability with SHAP.',
        'Metabase dashboard development.',
        'Version control with Git and GitHub.',
      ],
    },
  ],
};

export const internship = {
  role: 'Data Analytics Intern',
  org: 'Zaalima Development',
  period: 'May 2026 to August 2026',
  points: [
    'Cleaned and preprocessed datasets: missing values, duplicates, data types and categorical encoding.',
    'Ran exploratory analysis to find patterns, trends and relationships.',
    'Analyzed and visualized data with Python, Pandas, NumPy, Matplotlib and Seaborn.',
    'Implemented and compared Logistic Regression, Random Forest and XGBoost models.',
    'Applied feature engineering and SHAP to examine model predictions.',
    'Queried data with SQL and PostgreSQL.',
    'Built dashboards and reports to communicate findings and business insights.',
  ],
};

export const training = {
  title: 'Data Analytics with Generative AI',
  org: 'Techolas Technologies',
  period: 'Ongoing',
  note: 'Structured training programme in data analytics with GenAI, separate from the internship above.',
};

export const education = [
  { title: 'Data Analytics with Generative AI', org: 'Techolas Technologies', year: 'Ongoing' },
  { title: 'Post Graduate Diploma in Financial Management', org: 'Accounts Zone', year: '2024' },
  { title: 'Bachelor of Commerce, Accounting and Finance', org: 'University of Calicut', year: '2021 to 2024' },
];

export const certifications = [
  { title: 'Data Analytics Training', org: 'Zaalima Development' },
  { title: 'Introduction to Data Concepts', org: 'IBM SkillsBuild' },
];
