export const site = {
  name: "Vishal Vishwakarma",
  email: "vishalvsharma03@gmail.com",
  phone: "+91 7392011750",
  resume: "https://drive.google.com/file/d/1kecLtNTXoffFNJxFOgjcqGWhnWns0pgf/view?usp=sharing",
  social: {
    github: "https://github.com/Vishal-033",
    linkedin: "https://www.linkedin.com/in/vishal-vishwakarma-210b2a263/",
    leetcode: "https://leetcode.com/u/CodeCrafter03/",
    gfg: "https://www.geeksforgeeks.org/profile/vs433n5pt",
    hackerrank: "https://www.hackerrank.com/profile/221b449",
  },
};

export const skills = [
  ["Programming", "C++, Java, JavaScript, Python"],
  ["Frontend", "React, Next.js, Tailwind CSS, accessible UI"],
  ["Backend", "Node.js, Express, REST APIs, JWT"],
  ["Data", "MongoDB, MySQL, thoughtful data modelling"],
  ["AI", "Machine Learning, Computer Vision, GenAI, agents"],
  ["Workflow", "Git, Docker, Linux, Postman"],
] as const;

export const projects = [
  { slug: "agentic-workflow", name: "Agentic workflow studio", type: "Generative AI", summary: "A focused workspace for turning ambiguous tasks into auditable, multi-step AI workflows.", stack: ["Python", "React", "LLM APIs"], color: "from-indigo-500 to-cyan-400" },
  { slug: "full-stack-platform", name: "Full-stack platform", type: "Web engineering", summary: "A responsive product experience designed around clear flows, dependable APIs, and practical authentication.", stack: ["React", "Node.js", "MongoDB"], color: "from-fuchsia-500 to-indigo-500" },
  { slug: "vision-lab", name: "Vision lab", type: "Computer Vision", summary: "An exploration of computer vision pipelines with an emphasis on useful feedback and reliable results.", stack: ["Python", "OpenCV", "ML"], color: "from-blue-500 to-emerald-400" },
] as const;

export const articles = [
  { slug: "building-for-clarity", category: "Engineering", title: "Building for clarity before complexity", read: "5 min read" },
  { slug: "agentic-ai-notes", category: "AI", title: "What I am learning from agentic AI systems", read: "6 min read" },
  { slug: "dsa-practice", category: "Career", title: "A sustainable practice loop for DSA", read: "4 min read" },
] as const;
