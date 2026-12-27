// What I offer clients. Every item is something I've already done in a job or project on this site.

export type ServiceId = "websites" | "booking" | "fullstack" | "api" | "dashboard" | "devops" | "ai" | "support";

export interface Service {
  id: ServiceId;
  title: string;
  detail: string;
  ask: string; // completes "Hi Athul, I need ..."
}

export const services: Service[] = [
  { id: "websites", title: "Business websites", detail: "Fast, mobile-first sites that turn visitors into customers.", ask: "a business website" },
  { id: "booking", title: "Booking systems", detail: "Online appointments with automated email notifications.", ask: "a booking system" },
  { id: "fullstack", title: "Full stack web apps", detail: "React or Rails on the front, Node.js or .NET behind it.", ask: "a full stack web app" },
  { id: "api", title: "APIs and databases", detail: "REST APIs with secure sign-in, on MongoDB, PostgreSQL or MySQL.", ask: "an API and database" },
  { id: "dashboard", title: "Admin dashboards", detail: "Role-based access, so each person sees only what they need.", ask: "an admin dashboard" },
  { id: "devops", title: "Docker and CI/CD", detail: "Containerized apps with automated tests and releases.", ask: "Docker and CI/CD set up" },
  { id: "ai", title: "AI features", detail: "Chatbots, text analysis and computer vision.", ask: "an AI feature" },
  { id: "support", title: "Fixes and support", detail: "Finding the root cause of bugs and keeping your site online.", ask: "fixes and support" },
];
