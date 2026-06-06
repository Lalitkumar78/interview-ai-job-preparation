const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middlewares/file.middleware")

const interviewRouter = express.Router()



/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis of user self description,resume pdf and job description.
 * @access private
 */
interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewController.generateInterViewReportController)

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewId.
 * @access private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController)


/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user.
 * @access private
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController)


/**
 * @route GET /api/interview/resume/pdf
 * @description generate resume pdf on the basis of user self description, resume content and job description.
 * @access private
 */
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePdfController)



module.exports = interviewRouter





/**
 * data resume = ANKUR SHARMA

Bhopal, Madhya Pradesh, India
📧 ankur.sharma@email.com
📱 +91 9876543210
LinkedIn: linkedin.com/in/ankursharma
GitHub: github.com/ankursharma

PROFESSIONAL SUMMARY

MERN Stack Developer with 3+ years of experience in designing and developing scalable web applications. Proficient in JavaScript, TypeScript, React.js, Node.js, Express.js, and MongoDB. Experienced in building RESTful APIs, implementing authentication systems, optimizing database performance, and developing responsive user interfaces. Passionate about creating efficient, user-friendly, and maintainable software solutions.

TECHNICAL SKILLS

Languages: JavaScript, TypeScript, HTML5, CSS3

Frontend: React.js, Redux Toolkit, Tailwind CSS, Bootstrap

Backend: Node.js, Express.js

Database: MongoDB, Mongoose

DevOps & Tools: Git, GitHub, Docker (Basic), Postman, Linux

Concepts: REST APIs, JWT Authentication, MVC Architecture, Aggregation Pipelines, Database Indexing, API Security

WORK EXPERIENCE

Backend Developer

TechNova Solutions | Jan 2023 – Present

- Designed and implemented RESTful APIs serving over 15,000 active users.
- Optimized MongoDB queries using indexing and aggregation pipelines, reducing response times by 40%.
- Built authentication and authorization systems using JWT and role-based access control.
- Implemented Redis caching strategies to improve application performance.
- Collaborated with frontend developers and QA teams to deliver scalable solutions.
- Participated in code reviews and maintained coding standards.

Full Stack Developer

CodeWorks Pvt Ltd | Jul 2021 – Dec 2022

- Developed dynamic user interfaces using React.js and Redux Toolkit.
- Integrated third-party APIs including payment gateways and email services.
- Improved frontend performance by reducing bundle size by 20%.
- Developed reusable React components for faster development.
- Worked closely with UI/UX designers to create responsive web applications.
- Assisted in backend API development using Node.js and Express.js.

PROJECTS

AI Resume Builder

Technologies: Node.js, Express.js, MongoDB, Gemini API

- Developed an AI-powered resume generation platform.
- Implemented resume tailoring based on job descriptions.
- Generated PDF resumes using Puppeteer.
- Stored structured user and resume data in MongoDB.
- Added authentication and profile management features.

Real-Time Chat Application

Technologies: Node.js, Socket.io, MongoDB

- Built a real-time messaging platform.
- Implemented private messaging and group chat functionality.
- Designed event-driven backend architecture.
- Added online/offline user status tracking.
- Optimized socket connections for scalability.

E-Commerce Platform

Technologies: React.js, Node.js, Express.js, MongoDB

- Developed a complete e-commerce web application.
- Implemented product management, cart, and order processing modules.
- Integrated payment gateway APIs.
- Developed admin dashboard for inventory management.
- Secured APIs using JWT authentication.

EDUCATION

Bachelor of Technology (B.Tech) in Computer Science and Engineering

RGPV University, Bhopal
2020 – 2024
CGPA: 8.4/10

Class 12

CBSE Board
Percentage: 82%

Class 10

CBSE Board
Percentage: 85%

CERTIFICATIONS

- Full Stack Web Development Certification
- MongoDB Developer Fundamentals
- JavaScript Algorithms and Data Structures
- React.js Advanced Concepts

ACHIEVEMENTS

- Reduced API response time by 40% through database optimization.
- Developed applications serving 15,000+ active users.
- Successfully delivered multiple production-ready web applications.
- Mentored junior developers on MERN stack best practices.

LANGUAGES

- English
- Hindi

INTERESTS

- Open Source Contributions
- Web Development
- Cloud Technologies
- System Design


const selfDescription =
  `
I am a MERN stack developer with around 3 years of experience mainly focused on backend development using Node.js and MongoDB. I have worked on building REST APIs, implementing authentication using JWT, and optimizing database queries.

I enjoy working on system design problems and improving application performance. Recently, I have been exploring AI integrations using Gemini API and learning about scalable backend architecture. I have some basic knowledge of Redis and Docker but haven't used them extensively in production.


I am currently targeting backend developer roles where I can work on scalable systems and improve my expertise in distributed systems and performance optimization.
`
const jobDescription = `
Position: Backend Developer (Node.js)
Location: Remote / Bangalore

We are looking for a Backend Developer with strong experience in Node.js and database design to build scalable and high-performance APIs.

Responsibilities:
Design and develop scalable RESTful APIs using Node.js and Express.
Optimize database performance using indexing, query optimization, and caching strategies.
Implement authentication and authorization mechanisms.
Work with Redis or similar caching solutions.
Write clean, maintainable, and testable code.
Collaborate with frontend and DevOps teams.
Participate in system design discussions.

Required Skills:
3+ years experience in backend development.
Strong knowledge of Node.js and asynchronous programming.
Experience with MongoDB and database optimization techniques.
Familiarity with Redis or other caching solutions.
Understanding of API security best practices.
Good problem-solving skills and ability to work in a team.

Preferred Skills:
Experience with Docker and containerization.
Knowledge of cloud platforms (AWS, Azure, GCP).
Familiarity with TypeScript.
Experience with microservices architecture.
`


result = {
Server is running on port 3000
Connected to Database
{
  reportTitle: 'Interview Report - Backend Developer (Node.js)',
  candidateName: 'Ankur Sharma',
  candidateEmail: 'ankur.sharma@email.com',
  candidatePhone: '+91 9876543210',
  candidateLinkedIn: 'linkedin.com/in/ankursharma',
  positionAppliedFor: 'Backend Developer (Node.js)',
  interviewDate: '2024-07-30',
  interviewerName: 'Hiring Manager',
  overallAssessment: "Ankur Sharma is a strong candidate for the Backend Developer (Node.js) role. He possesses 3+ years of focused experience in MERN stack development, with significant expertise in backend technologies like Node.js, Express.js, and MongoDB. His resume and self-description clearly indicate a strong alignment with the job description's core requirements, especially in API design, database optimization, and implementing authentication/caching strategies. He is proactive in learning new technologies and has relevant project experience.",
  strengths: [
    'Over 3 years of hands-on experience in backend development, directly matching the job requirement.',
    'Strong proficiency in Node.js, Express.js, and MongoDB, with proven experience in optimizing MongoDB queries (indexing, aggregation pipelines, reducing response times by 40%).',
    'Direct experience in implementing Redis caching strategies to improve application performance.',
    'Expertise in designing and implementing RESTful APIs, including authentication (JWT) and authorization (role-based access control).',
    'Experience in building scalable solutions for applications serving over 15,000 active users.',
    'Familiarity with TypeScript (listed in technical skills) and basic knowledge of Docker (preferred skills).',
    'Strong project portfolio demonstrating practical application of backend skills (AI Resume Builder, Real-Time Chat, E-Commerce Platform).',
    'Proactive approach to learning new technologies (AI integrations, scalable backend architecture) and passionate about system design.'
  ],
  areasForImprovement: [
    "While he has 'basic' knowledge of Docker, his self-description indicates he hasn't used it extensively in production.",
    "Lack of explicit mention of experience with specific cloud platforms (AWS, Azure, GCP), which is a 'preferred skill'.",
    "No explicit mention of experience with microservices architecture, which is a 'preferred skill'.",
    'Experience with writing unit/integration tests is not explicitly highlighted, although he mentions maintaining coding standards.'
  ],
  technicalSkillsAlignment: [
    'Node.js and asynchronous programming: Strong match.',
    'MongoDB and database optimization: Strong match (indexing, aggregation pipelines, Mongoose).',
    'Redis or other caching solutions: Strong match (implemented Redis caching).',
    'API security best practices: Strong match (JWT, role-based access control).',
    'TypeScript: Good match (listed as a language skill).',
    'Docker and containerization: Basic match (basic knowledge, not extensive production use).',
    'Cloud platforms (AWS, Azure, GCP): No explicit match in resume/self-description.',
    'Microservices architecture: No explicit match in resume/self-description.'
  ],
  experienceAlignment: [
    'Backend Developer at TechNova Solutions (Jan 2023 – Present) perfectly aligns with responsibilities: designing RESTful APIs, optimizing MongoDB, building authentication, implementing Redis caching, and collaborating with teams.',
    'Full Stack Developer at CodeWorks Pvt Ltd (Jul 2021 – Dec 2022) provided foundational experience, including assisting in backend API development using Node.js and Express.js.'
  ],
  projectsRelevance: [
    'AI Resume Builder: Demonstrates Node.js, Express.js, MongoDB, API integration (Gemini), and authentication.',
    'Real-Time Chat Application: Highlights Node.js, Socket.io, MongoDB, and scalable backend architecture.',
    'E-Commerce Platform: Comprehensive project showcasing full MERN stack proficiency, including product management, payment integration, and JWT authentication for APIs.'
  ],
  interviewerNotes: 'Ankur presents as a self-aware candidate with a clear focus on backend development. His achievements, such as reducing API response time by 40% and developing applications for 15,000+ users, are impressive. His interest in open source, cloud technologies, and system design indicates a strong drive for continuous improvement. He is particularly enthusiastic about working on scalable systems and enhancing his expertise in distributed systems and performance optimization.',
  recommendation: 'Recommend for further interview (Technical Round).',
  nextSteps: 'Schedule a technical coding/system design interview to delve deeper into his problem-solving abilities, distributed systems knowledge, and hands-on coding skills, particularly around Node.js performance and database interactions.'
}

output = {
[
  {
    report_id: 'INT-2023-AS',
    candidate_name: 'Ankur Sharma',
    position: 'Backend Developer (Node.js)',
    overall_assessment: 'Highly Qualified',
    score: 8.8,
    experience_summary: 'Ankur has 3+ years of experience specializing in the MERN stack with a strong focus on backend architecture. He has demonstrated success in optimizing MongoDB performance and building scalable RESTful APIs for over 15,000 active users.',
    technical_skills_analysis: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Authentication',
      'Redis (Basic)',
      'Docker (Basic)',
      'TypeScript',
      'REST APIs'
    ],
    key_strengths: [
      'Strong database optimization skills, specifically reducing response times by 40% through indexing and aggregation.',
      'Experience with real-world scalability and high-traffic applications.',
      'Practical application of AI through integration with Gemini API.',
      'Solid understanding of security protocols like JWT and RBAC.'
    ],
    areas_for_improvement: [
      'Limited production-level experience with Docker and Redis.',
      'Lack of explicit experience with microservices architecture mentioned in the preferred skills.',
      'Minimal exposure to cloud platforms like AWS or Azure.'
    ],
    project_review: [
      'AI Resume Builder: Showcases modern API integration and document processing.',
      'Real-Time Chat Application: Demonstrates proficiency in event-driven architecture and Socket.io.',
      'E-Commerce Platform: Proves ability to handle complex modules like payment gateways and inventory management.'
    ],
    culture_fit: 'High - demonstrates passion for system design and open-source contributions, which aligns with collaborative engineering teams.',
    recommendation: 'Proceed to Technical Interview round focusing on system design and distributed systems to gauge depth of performance optimization knowledge.'
  }
]


[
  {
    "candidate_name": "Ankur Sharma",
    "target_role": "Backend Developer (Node.js)",
    "experience_level": "3+ Years",
    "education": "B.Tech in Computer Science and Engineering (8.4 CGPA)",
    "technical_skills_evaluation_summary": "The candidate shows strong proficiency in the Node.js ecosystem and MongoDB. His experience with RESTful API design, database optimization, and real-time systems via Socket.io aligns well with the job requirements. He possesses the necessary skills for mid-level backend development but requires further exposure to DevOps and microservices.",
    "strengths": [
      "Significant experience in database optimization, specifically reducing response times by 40% using MongoDB indexing.",
      "Proven ability to build and scale applications for over 15,000 active users.",
      "Direct experience with modern AI integration (Gemini API) and real-time messaging.",
      "Solid foundation in API security, JWT, and role-based access control."
    ],
    "weaknesses": [
      "Limited production-level experience with Docker and containerization.",
      "Caching experience (Redis) is present but primarily at a basic level.",
      "Candidate has not yet worked extensively with microservices architecture or cloud-native services (AWS/Azure)."
    ],
    "job_alignment_score": "90%",
    "suggested_interview_questions": [
      "Can you describe the specific MongoDB aggregation pipelines you used to optimize query performance?",
      "How do you manage memory leaks and ensure the stability of a Node.js process in a production environment?",
      "Walk us through the event-driven architecture you designed for the Real-Time Chat Application.",
      "If you had to migrate your current monolithic applications to a microservices architecture, what would be your primary concerns?",
      "Describe your experience with Redis and how you would implement a cache-aside pattern to improve read performance."
    ],
    "final_recommendation": "Highly Recommended for Technical Interview"
  }
]

 */