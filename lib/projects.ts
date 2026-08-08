// Project entries. Only add entries with details actually supplied by the
// company — do not invent client names, values, locations, or dates.
// This array is intentionally empty until real project data is provided.

export type Project = {
  slug: string;
  title: string;
  industry?: string;
  location?: string;
  description: string;
  image: string;
};

export const projects: Project[] = [];
