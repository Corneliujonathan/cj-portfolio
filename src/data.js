// Edit your content here. Blank links and files stay hidden on the site.
export const me = {
  name: 'Corneliu Jonathan',
  email: 'corneliujone2004@gmail.com',
  phone: '+91 7200057122',
  whatsapp: 'https://wa.me/917200057122?text=' + encodeURIComponent('Hi Corneliu, I have a project to discuss.'),
  linkedin: 'https://www.linkedin.com/in/corneliujonathan/',
  github: 'https://github.com/Corneliujonathan',
  resume: '' // put resume.pdf in /public, then set '/resume.pdf'
}
export const services = {
  'Web development': [
    ['Business websites', 'A clear online home for your services, products and contact details.'],
    ['Responsive websites', 'Layouts that work on phones, tablets and desktops.'],
    ['E-commerce websites', 'Online stores with a product catalogue and ordering flow.'],
    ['Frontend development', 'Interfaces built with React, JavaScript and Bootstrap.'],
    ['REST API integration', 'Connecting your site or app to other services.'],
    ['Database-backed web apps', 'Applications that store and manage your business data.']
  ],
  'Data analytics': [
    ['SQL and MySQL analysis', 'Queries that answer specific business questions.'],
    ['Excel reporting and cleaning', 'Tidy data and reports you can reuse.'],
    ['Power BI dashboards', 'Interactive views of the numbers you track.'],
    ['Business intelligence reporting', 'Regular reporting to support decisions.'],
    ['Python data analysis', 'Analysis with Pandas and NumPy.'],
    ['Data visualisation', 'Charts that make patterns easy to see.']
  ]
}
export const skills = {
  Frontend: ['HTML5','CSS3','JavaScript','React.js','Bootstrap'],
  Backend: ['Python','Django','Django REST Framework'],
  Database: ['MySQL','PostgreSQL','SQL'],
  'Data analytics': ['Microsoft Excel','Power BI','Tableau','Pandas','NumPy'],
  Tools: ['Git','GitHub','VS Code','MySQL Workbench','Figma']
}
// image: '/name.webp' (in /public) replaces the generated preview
export const projects = [
  { title: 'Tesla Energy: renewable curtailment and battery sizing', tech: ['Power BI','MySQL','Power Query','DAX'], flow: ['MySQL','Power Query','DAX','Power BI'],
    overview: 'An analysis of renewable energy curtailment and utility battery sizing.', focus: 'Renewable energy analysis, net load ramp and battery sizing.' },
  { title: 'AI job matching system', tech: ['Python','NLP','spaCy','scikit-learn','Streamlit'], flow: ['Text','spaCy','scikit-learn','Streamlit'],
    overview: 'A Python application that applies natural language processing to job matching.', focus: 'NLP with spaCy and scikit-learn, presented through Streamlit.' },
  { title: 'AI customer support agent', tech: ['Python','LangChain','LLMs','REST APIs','Streamlit'], flow: ['Query','LangChain','LLM','Reply'],
    overview: 'A customer support agent built around large language models.', focus: 'LangChain orchestration, REST APIs and a Streamlit interface.' },
  { title: 'Business websites: Mark Mobiles and Mark Traders', tech: ['Web design','Frontend development'], flow: ['Brief','Design','Build'],
    overview: 'Websites and business-oriented digital solutions for two businesses.', focus: 'Web design and frontend development.' },
  { title: 'SQL database management', tech: ['SQL','Relational design'], flow: ['Schema','Tables','Queries'],
    overview: 'Database projects covering design, querying and data management.', focus: 'Relational database design and SQL queries.' }
].map(p => ({ image: '', demo: '', repo: '', ...p }))
export const experience = [
  ['Freelance work', 'Web development and digital marketing, including business websites for Mark Mobiles and Mark Traders.'],
  ['Internship', 'Software development internship experience.'],
  ['Participation', 'Smart India Hackathon participant.'],
  ['Leadership', 'Coordinated a technical symposium.'],
  ['Learning', 'Technical project participation and certifications.']
]
