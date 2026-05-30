export const BRAND = {
  name: "Unity Learners Club",
  shortName: "ULC",
  tagline: "Empowering Growth Through Knowledge",
  colors: {
    primary: "#0B0B1A",
    secondary: "#B08D57",
    background: "#FFFFFF",
    muted: "#F5F5F5",
  },
  readingSchedule: {
    day: "Every Tuesday",
    start: "10:00 PM",
    end: "12:30 AM",
    timezone: "East Africa Time (EAT)",
    timezoneId: "Africa/Nairobi",
  },
  communityRules: {
    allowed: [
      "Discussions",
      "Comments",
      "Questions",
      "Book Requests",
    ],
    notAllowed: ["Personal Advertisements"],
  },
} as const;
