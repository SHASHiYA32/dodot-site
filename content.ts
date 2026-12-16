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
  // Add new builds ABOVE this line, then the old ones move down automatically:
  // { version: "1.1.0", date: "...", notes: "...", android: "https://.../DoDot-1.1.0.apk", ios: "https://..." },
];
