export const SITE_META = {
  name: "Praise Chacko Manu",
  monogram: "PCM",
  shortMark: "P",
  subtitles: ["CSE Student", "Python & C Programmer", "Aspiring Researcher"],
  intro:
    "I'm a first-semester B.Tech Computer Science and Engineering student at Amal Jyothi College of Engineering, Kanjirappally, after completing my schooling at United Indian School in Abassiya, Kuwait. I enjoy building a strong foundation in programming and problem-solving while preparing for future internships and higher studies.",
  location: "Kanjirappally, Kottayam, Kerala, India",
  batch: "2026 – 2030",
  status: "Finishing 1st Semester · Graduating 2030",
  goals: "Open to internships and higher studies opportunities",
};

export const ABOUT = {
  bio: [
    "My name is Praise Chacko Manu, and I am currently pursuing my B.Tech in Computer Science and Engineering (2026–2030 batch) at Amal Jyothi College of Engineering in Kanjirappally, Kottayam, Kerala, India.",
    "Before beginning university, I completed my entire schooling from LKG to 12th grade at United Indian School in Abassiya, Kuwait. Right now, I am focused on strengthening my core fundamentals in Python and C, exploring campus technical events, and laying the groundwork for meaningful internships and higher studies.",
  ],
  educationTimeline: [
    {
      period: "2026 – 2030",
      title: "B.Tech in Computer Science & Engineering",
      institution: "Amal Jyothi College of Engineering",
      location: "Kanjirappally, Kottayam, Kerala, India",
      details:
        "Currently finishing my first semester, building foundational skills in programming, algorithms, and collaborative engineering.",
      current: true,
    },
    {
      period: "LKG – Grade 12",
      title: "Schooling (Primary to Senior Secondary)",
      institution: "United Indian School",
      location: "Abassiya, Kuwait",
      details:
        "Completed my foundational schooling from LKG through 12th grade, developing curiosity in computing and mathematics.",
      current: false,
    },
  ],
};

export const SKILLS = {
  active: [
    {
      name: "Python",
      level: "Active",
      note: "Core problem-solving, scripting, and foundational programming.",
    },
    {
      name: "C",
      level: "Active",
      note: "Structured programming, memory fundamentals, and academic coursework.",
    },
  ],
  learning: [
    {
      name: "JavaScript",
      level: "Learning",
      note: "Exploring interactive web development and modern frontend tooling.",
    },
    {
      name: "MATLAB",
      level: "Learning",
      note: "Numerical computing, matrices, and engineering problem-solving.",
    },
  ],
  cgpa: "Coming soon",
  comingSoonNote:
    "More languages, frameworks, and tools will be added here as I progress through my B.Tech semesters.",
};

/**
 * Add projects here anytime using this shape:
 * {
 *   id: "unique-slug",
 *   title: "Project Title",
 *   description: "Short summary of what it does and why you built it.",
 *   tags: ["Python", "React"],
 *   githubUrl: "https://github.com/...",
 *   liveUrl: "https://...", // optional
 * }
 */
export const PROJECTS = [];

export const EXPERIENCE = [
  {
    period: "2026",
    category: "Leadership",
    title: "Member, General Body of the Student Council",
    organization: "Amal Jyothi College of Engineering",
    description:
      "Representing peers in the Student Council General Body and contributing to student-led campus initiatives.",
  },
  {
    period: "2026",
    category: "Hackathon",
    title: "Shortlisted — Smart India Hackathon (SIH) 2026",
    organization: "Smart India Hackathon",
    description:
      "Shortlisted in the initial selection stage for SIH 2026; final contestants are yet to be announced.",
  },
  {
    period: "2026",
    category: "Hackathon",
    title: "Participant — Build X Hackathon at AI Conclave",
    organization: "Amal Jyothi College of Engineering",
    description:
      "Collaborated and prototyped ideas during the Build X Hackathon hosted as part of the AI Conclave.",
  },
];

export const CONTACT = {
  email: "praisechackomanu2030@cs.ajce.in",
  instagramHandle: "@praise_eeyyy",
  instagramUrl: "https://instagram.com/praise_eeyyy",
};

export const HOME_PREVIEWS = [
  {
    title: "About Me",
    description: "From United Indian School in Kuwait to B.Tech CSE at Amal Jyothi.",
    to: "/about",
    cta: "Read my story",
  },
  {
    title: "Skills",
    description: "Working with Python & C while learning JavaScript and MATLAB.",
    to: "/skills",
    cta: "Explore skills",
  },
  {
    title: "Projects",
    description: "A dedicated space ready for upcoming coursework and personal builds.",
    to: "/projects",
    cta: "View projects",
  },
  {
    title: "Experience",
    description: "Student Council, SIH 2026 shortlist, and Build X Hackathon.",
    to: "/experience",
    cta: "See timeline",
  },
];
