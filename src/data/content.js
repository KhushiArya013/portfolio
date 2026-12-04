// ─────────────────────────────────────────────────────────────
// Edit this file to change personal info, links and projects.
// Leave a link as "" and its button is hidden automatically.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Khushi Arya',
  role: 'Software developer in the making',
  email: 'khushia0705@gmail.com',
  github: 'https://github.com/KhushiArya013',
  linkedin: 'https://www.linkedin.com/in/khushi-arya-aa1515327',
  reposUrl: 'https://github.com/KhushiArya013?tab=repositories', // card fallback link
  resume: '/Khushi_Arya_Resume.pdf', // replace the PDF in /public with the same name
  college: 'Indian Institute of Information Technology, Lucknow',
  degree: 'B.Tech in Information Technology',
  period: 'Aug 2024 – Jun 2028',
  cgpa: '8.3',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'involvement', label: 'Beyond code' },
  { id: 'contact', label: 'Contact' },
]

export const stats = [
  { value: '1614', label: 'CodeChef rating' },
  { value: '1375', label: 'Codeforces rating' },
  { value: '600+', label: 'LeetCode problems' },
  { value: '8.3', label: 'CGPA' },
]

export const skills = [
  { title: 'Languages', items: ['Java', 'C++', 'Python', 'JavaScript', 'C', 'SQL', 'HTML', 'CSS', 'Solidity', 'Bash'] },
  { title: 'Frameworks & Libraries', items: ['React.js', 'Node.js', 'Express.js', 'FastAPI', 'Socket.IO', 'TailwindCSS'] },
  { title: 'Tools & Practices', items: ['Git/GitHub', 'REST APIs', 'MongoDB', 'Docker', 'Postman', 'VS Code', 'Debugging'] },
  { title: 'CS Fundamentals', items: ['Data Structures & Algorithms', 'OOP', 'Complexity Analysis', 'DBMS'] },
  { title: 'Soft Skills', items: ['Problem-Solving', 'Self-Motivation', 'Collaboration & Code Review', 'Communication', 'Teamwork'] },
]

// github / live: put the URL string here. Empty string = button hidden.
export const projects = [
  {
    title: 'Verity-Flow',
    subtitle: 'Resume & Job Description Analysis Toolkit',
    year: '2026',
    summary:
      'A full-stack toolkit for matching a resume against a job description, refining the JD and getting feedback on the resume. The FastAPI backend handles PDF and DOCX parsing and third-party API calls asynchronously.',
    points: [
      'Async FastAPI request handling with sub-3-second analysis latency under concurrent load in local testing, plus structured error handling across the pipeline.',
      'Google OAuth 2.0 with the Drive Picker API for resume import, multipart uploads and JWT-based authentication.',
      'Groq Llama 3 API with structured JSON output parsing for resume text extraction and ATS-style analysis.',
    ],
    stack: ['Python', 'FastAPI', 'React.js', 'Vite', 'REST APIs', 'Google OAuth 2.0'],
    github: 'https://github.com/KhushiArya013/Resume-JDMatcher',
    live: '',
  },
  {
    title: 'RideSync',
    subtitle: 'Real-Time Campus Mobility Platform',
    year: 'Jul 2026',
    summary:
      'A real-time ride platform for passengers and drivers. Socket.IO WebSockets keep state in sync across clients for live matching, covering the full ride lifecycle: Request, Accept, Start, Complete.',
    points: [
      'RESTful APIs with Express.js and MongoDB Atlas, using JWT authentication and role-based access control.',
      'A GenAI assistant (Groq Llama 3 API) for campus-ride demand forecasting.',
      'A Driver Earnings Dashboard with peak-hour and demand-zone analytics.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Socket.IO', 'JWT', 'Zustand', 'Vite'],
    github: 'https://github.com/KhushiArya013/ridesync',
    live: '',
  },
  {
    title: 'CollabVerse',
    subtitle: 'Decentralized Web3 Collaboration Platform',
    year: 'Jan 2025',
    summary:
      'A team project connecting brands, influencers and creators for secure, transparent sponsorships. I wrote the creator-side smart contract and contributed to the React.js frontend integration.',
    points: [
      'Smart contract for creator onboarding, collaboration requests and automated agreement execution.',
      'Contributed to wiring the React.js frontend to the contracts.',
    ],
    stack: ['Solidity', 'Ethers.js', 'React.js', 'Node.js', 'Express.js', 'IPFS', 'MetaMask'],
    github: 'https://github.com/KhushiArya013/stable_coins',
    live: '',
  },
]

export const cpStats = [
  { platform: 'LeetCode', main: '600+', note: 'DSA problems solved across arrays, trees, graphs and DP' },
  { platform: 'Codeforces', main: '1375', note: 'Pupil. Active in rated Div. 2 contests' },
  { platform: 'CodeChef', main: '1614', note: '65 rated contests. Global Rank 372 in Starters 246' },
]

export const achievements = [
  {
    title: 'Goldman Sachs India Hackathon 2026',
    meta: '2026',
    text: 'Ranked in the top 20% among 15,000+ participants, solving challenges in algorithmic optimization and full-stack problem-solving.',
  },
  {
    title: 'AlgoUniversity Tech Fellowship 2025',
    meta: 'Aug 2025',
    text: 'Advanced to Stage 2, placing in the top 8% nationwide out of 250,000 participants.',
  },
  {
    title: 'GirlScript Summer of Code 2024',
    meta: 'Oct 2024',
    text: 'Selected as an open-source contributor. Submitted pull requests across multiple repositories and worked in feedback from maintainers and mentors.',
  },
  {
    title: 'Hackofiesta 6.0',
    meta: 'IIIT Lucknow',
    text: 'Finalist in the institute-level hackathon.',
  },
]

export const involvement = [
  {
    title: 'Zephyr',
    subtitle: 'The Dance Society, IIIT Lucknow',
    meta: 'Oct 2025 – Present',
    text: 'Member, taking part in institute-level cultural events and activities.',
  },
  {
    title: 'Crotonia',
    subtitle: 'The Literary Society, IIIT Lucknow',
    meta: 'Oct 2025 – Present',
    text: 'Member, taking part in the club’s events and activities.',
  },
]
