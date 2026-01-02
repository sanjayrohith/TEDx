export const speakers = [
  { id: 1, image: "speaker1.png", name: "Speaker 1", title: "Thought Leader", type: "speaker" },
  { id: 2, image: "speaker2.png", name: "Speaker 2", title: "Innovator", type: "speaker" },
  { id: 3, image: "speaker3.png", name: "Speaker 3", title: "Entrepreneur", type: "speaker" },
  { id: 4, image: "speaker4.png", name: "Speaker 4", title: "Visionary", type: "speaker" },
  { id: 5, image: "speaker5.png", name: "Speaker 5", title: "Creator", type: "speaker" },
  { id: 6, image: "speaker6.png", name: "Speaker 6", title: "Expert", type: "speaker" },
  { id: 7, image: "speaker7.png", name: "Speaker 7", title: "Leader", type: "speaker" },
  { id: 8, image: "speaker8.png", name: "Speaker 8", title: "Pioneer", type: "speaker" },
  { id: 9, image: "speaker9.png", name: "Speaker 9", title: "Specialist", type: "speaker" },
  { id: 10, image: "speaker10.png", name: "Speaker 10", title: "Researcher", type: "speaker" },
];

export const studentSpeakers = [
  { id: 11, image: "student-speaker1.png", name: "Student Speaker 1", title: "Student Innovator", type: "student" },
  { id: 12, image: "student-speaker2.png", name: "Student Speaker 2", title: "Student Leader", type: "student" },
  { id: 13, image: "student-speaker3.png", name: "Student Speaker 3", title: "Student Creator", type: "student" },
  { id: 14, image: "student-speaker4.png", name: "Student Speaker 4", title: "Student Pioneer", type: "student" },
  { id: 15, image: "student-speaker5.png", name: "Student Speaker 5", title: "Student Visionary", type: "student" },
  { id: 16, image: "student-speaker6.png", name: "Student Speaker 6", title: "Student Expert", type: "student" },
];

// Get featured speakers for home page (first 6)
export const featuredSpeakers = speakers.slice(0, 6);

// Get all speakers combined
export const allSpeakers = [...speakers, ...studentSpeakers];
