// All download links live here. Edit this file, nothing else, to publish a new build.
// Newest release FIRST. releases[0] is the "latest" shown in the Download panel;
// everything after it appears under "Previous versions".
// Leave a link as "" and its button shows "Coming soon".

export type Release = {
  version: string;
  date?: string;   // e.g. "14 Dec 2026"
  notes?: string;
  android?: string; // direct APK link
  ios?: string;     // App Store / TestFlight / IPA link
  size?: string;    // e.g. "24 MB"
};

export const site = {
  name: "DoDot",
  repo: "https://github.com/SHASHiYA32/DoDot-app",
};

export const releases: Release[] = [
  {
    version: "1.1.0",
    notes: "Initial release: Routine, App UI.",
    android: "https://github.com/SHASHiYA32/DoDot-app/releases/download/1.1.0/DoDot-v1.1.0.apk",
    ios: "",
  },
  {
    version: "1.0.0",
    notes: "Initial release: tasks, daily streak and a PIN-locked diary.",
    android: "https://github.com/SHASHiYA32/DoDot-app/releases/download/v1.0.0/DoDot.apk",
    ios: "",
  },
];

export const steps = [
  { t: "Add your tasks", d: "Type it in one line, pick Low, Normal or High, and tap Add." },
  { t: "Watch the day fill in", d: "The progress ring and your week bars update as you finish things." },
  { t: "Keep your streak", d: "Come back tomorrow and your day streak keeps counting." },
  { t: "Write, then lock it", d: "Set a PIN of 6+ digits or a password of 8+ characters on your diary." },
];

export const faqs = [
  { q: "How do I lock my diary?", a: "Open the Diary tab and choose a PIN of 6 or more digits, or a password of 8 or more characters. A long password is the strongest." },
  { q: "Which phones does it run on?", a: "Android today, through the APK. The iOS build appears in the download panel as soon as its link is added." },
  { q: "How do I install the APK?", a: "Download it, open the file, and if Android asks, allow installs from your browser or files app. Then tap Install." },
  { q: "Can I get an older version?", a: "Yes. Open the download panel and scroll to Previous versions." },
  { q: "Where is the source code?", a: "On GitHub, in the DoDot-app repository linked in the footer." },
];

export const nav = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Privacy", href: "#privacy" },
  { label: "FAQ", href: "#faq" },
];

export const marquee = {
  tasks: ["Gym at 6", "Finish project report", "Call mum", "Write in your diary", "Buy oat milk", "3 day streak", "Book dentist", "Water the plants"],
  tools: ["Today", "Tasks", "Diary", "Streaks", "Priorities", "PIN lock", "Themes", "Weekly bars"],
};

export const features = [
  { cls: "c-a", type: "stat", value: "60%", t: "Your day, at a glance", d: "A ring and weekly bars show how much of today is done." },
  { cls: "c-b", type: "pills", t: "Tasks with priorities", d: "Mark what matters, then filter by Open, Done or All." },
  { cls: "c-c", type: "stat", value: "3", t: "Day streak", d: "See how many days in a row you've kept going." },
  { cls: "c-d", type: "stat", value: "PIN", t: "A diary with a lock", d: "6+ digit PIN or 8+ character password." },
  { cls: "c-e", type: "dots", t: "Themes and security", d: "Make it yours, and keep it safe." },
];

export const privacy = { text: "Your diary is yours alone. Lock it with a PIN or a long password.", highlight: ["alone.", "PIN"] };
