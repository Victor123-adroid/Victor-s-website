import { TimelineEvent, Skill } from './types';

export const PERSONAL_INFO = {
  name: "Victor Kipngetich",
  role: "Software Engineering Student",
  university: "Kirinyaga University",
  email: "Victorkipngetichc635@gmail.com",
  github: "https://github.com/Victor123-adroid",
  linkedin: "https://linkedin.com",
  facebook: "https://facebook.com",
  tiktok: "https://tiktok.com",
  youtube: "https://youtube.com",
  bio: "I am a passionate Software Engineering student exploring the intersection of creative design and robust engineering. This portfolio documents my journey from a curious child dismantling radios to a developer building the future."
};

export const CHILDHOOD_EVENTS: TimelineEvent[] = [
  {
    year: "2005",
    title: "First Computer",
    description: "My father brought home a Pentium 4. I spent hours exploring MS Paint and breaking the OS.",
    icon: "computer"
  },
  {
    year: "2010",
    title: "The Lego Era",
    description: "Developed spatial reasoning and patience building complex Lego technic sets. The foundation of my engineering mindset.",
    icon: "lego"
  },
  {
    year: "2015",
    title: "First Code",
    description: "Wrote my first 'Hello World' in Python during a summer camp. I was instantly hooked by the logic.",
    icon: "code"
  }
];

export const EDUCATION_EVENTS: TimelineEvent[] = [
  {
    year: "2020 - 2024",
    title: "Moi Minaiet Boys",
    description: "High School education located in Bomet, Sotik. Graduated with a strong foundation in Sciences and Mathematics.",
    icon: "school"
  },
  {
    year: "2024 - 2028",
    title: "Kirinyaga University",
    description: "Pursuing a degree in Software Engineering in Kirinyaga, Kutus. Focusing on full-stack development, algorithms, and system architecture.",
    icon: "university"
  }
];

export const SKILLS_DATA: Skill[] = [
  { name: 'React', level: 90, category: 'Technical', fullMark: 100 },
  { name: 'TypeScript', level: 85, category: 'Technical', fullMark: 100 },
  { name: 'UI/UX Design', level: 75, category: 'Creative', fullMark: 100 },
  { name: 'Java', level: 80, category: 'Technical', fullMark: 100 },
  { name: 'Communication', level: 95, category: 'Soft', fullMark: 100 },
  { name: 'Problem Solving', level: 88, category: 'Soft', fullMark: 100 },
];

export const FUTURE_GOALS = [
  "Become a Full Stack Engineer at a tech startup.",
  "Contribute to open-source projects impacting education.",
  "Travel to Japan to explore the tech scene.",
  "Master machine learning integration in web apps."
];