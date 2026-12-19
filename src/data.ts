export const profile = {
  name: 'Shiva Sai Varun Dharoor',
  headline: 'I build software that can retrieve, reason and ship.',
  tagline: 'Software engineering, AI/ML research and full-stack web & Android development.',
  email: 'dshivasaivarun@gmail.com', phone: '+91 8712712885',
  linkedin: 'https://www.linkedin.com/in/shiva-sai-varun-dharoor/',
  github: 'https://github.com/dshivasaivarun-lgtm',
}
export const about = [
  "I'm a B.Tech Computer Science student at PES University, Bengaluru (2024–2028), currently holding a CGPA of 8.2/10.",
  "My work sits between two worlds: AI/ML research and dependable product engineering. This year I joined PES University's Center for Data Science and Applied Machine Learning as a research intern, designing an agentic video RAG pipeline that routes retrieval by uncertainty to close temporal and cross-modal evidence gaps.",
  "Outside research I build full-stack web apps, Android apps and real-time systems, and I care about the unglamorous parts: concurrency guards, failover, offline persistence and tests that run in CI.",
  "I'm looking for internships in Software Engineering and AI/ML where I can apply problem-solving skills to real-world solutions.",
]
export const skills: { title: string; items: string[] }[] = [
  { title: 'Languages', items: ['Python', 'C++', 'C', 'JavaScript', 'Kotlin', 'C#', 'SQL'] },
  { title: 'AI & ML', items: ['PyTorch', 'scikit-learn', 'OpenCV', 'YOLOv8', 'Pandas', 'NumPy', 'LLMs', 'RAG', 'Vision-Language Models'] },
  { title: 'Web', items: ['React', 'Node.js', 'Express', 'RESTful APIs', 'WebSockets'] },
  { title: 'Mobile', items: ['Android SDK', 'Jetpack Compose', 'Kotlin'] },
  { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'] },
  { title: 'Tools', items: ['Git', 'CI/CD', 'Linux', 'Unity', 'JUnit'] },
]
export type Project = { name: string; desc: string; tech: string[]; features: string[]; status?: string; github?: string; demo?: string; hue?: number }
// To add a project, copy one entry below and edit it. github and demo are optional.
export const projects: Project[] = [
  { name: 'Saree Style Recognition & Virtual Try-On', status: 'Ongoing', hue: 320,
    desc: 'A component-level vision pipeline that isolates the pallu, pleats and blouse to classify regional saree styles.',
    tech: ['Python', 'YOLOv8', 'SegFormer', 'U-Net', 'OpenCV', 'CVAT'],
    features: ['Segmentation and detection models isolate pallu, pleats and blouse regions', 'Color, texture, shape and spatial features drive regional style recognition', 'Prototype virtual try-on generation for saree previews on target subjects'] },
  { name: 'Event Management System', hue: 200,
    desc: 'Event registration with cancellation and FIFO waitlisting that stays consistent under concurrency.',
    tech: ['React', 'Node.js', 'Express', 'Sequelize', 'SQLite', 'PostgreSQL'],
    features: ['Atomic capacity checks and duplicate-registration guards', 'Role-based organizer and admin dashboards with filtered CSV exports', 'Regression tests and coverage checks in GitHub Actions CI with requirement traceability'] },
  { name: 'Travel Destination Explorer', hue: 160,
    desc: 'A reactive Android app that discovers attractions 3–10 km around you on OpenStreetMap.',
    tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Room', 'Retrofit', 'OkHttp', 'OSMDroid'],
    features: ['MVVM with Material 3 and StateFlow', 'Fault-tolerant networking: exponential backoff, mirror failover, auth and User-Agent interceptors', 'Overpass QL and Haversine distance queries', 'Wikimedia Commons media pipeline with a thread-safe cache and offline Room persistence', 'JUnit and coroutine tests covering API failover and DAOs'] },
  { name: 'Code with Co', status: 'Real-time collaborative code platform', hue: 262,
    desc: 'A collaborative coding platform with live cursors, multi-user presence and in-room chat.',
    tech: ['Node.js', 'Socket.IO', 'WebSockets', 'MongoDB'],
    features: ['Low-latency state synchronization over WebSockets and Socket.IO', 'Isolated Node.js execution sandboxes with role-based session controls', 'MongoDB-backed version history'] },
]
export const timeline = [
  { when: 'April–July 2026', title: 'AI/ML Research Intern', org: 'Center for Data Science and Applied Machine Learning, PES University',
    points: ['Designed an agentic video RAG pipeline with uncertainty-guided retrieval, multimodal embeddings and iterative reasoning.', 'Evaluated VLMs and LLMs for multi-step video reasoning and grounded, evidence-backed answers.', 'Researched semantic retrieval and uncertainty estimation to improve precision and reduce hallucinations.'] },
  { when: '2024 – 2028', title: 'B.Tech, Computer Science and Engineering', org: 'PES University, Bengaluru', points: ['CGPA: 8.2/10'] },
  { when: 'Certification', title: 'Generative AI Mastermind', org: 'Outskill', points: [] },
  { when: 'Activity', title: 'Technical Club Member', org: 'Sahay AI, PES University', points: [] },
]
export const facts: [string, string][] = [
  ['Studying', 'B.Tech CSE, PES University'], ['Graduating', '2028'], ['CGPA', '8.2 / 10'],
  ['Latest role', 'AI/ML Research Intern, 2026'], ['Looking for', 'SWE and AI/ML internships'],
]
