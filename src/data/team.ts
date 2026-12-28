import type { Person } from "@/components/ui/AvatarStack";

// Placeholder photos (from pravatar.cc). Replace with your real team:
// drop photos in /public/images/team/ and update names + src below.
export const team: Person[] = [
  { name: "Team member 1", src: "/images/team/avatar-1.jpg" },
  { name: "Team member 2", src: "/images/team/avatar-2.jpg" },
  { name: "Team member 3", src: "/images/team/avatar-3.jpg" },
  { name: "Team member 4", src: "/images/team/avatar-4.jpg" },
];

export type Member = { name: string; role: string; photo: string };

// About page team cards. PLACEHOLDERS: test names and photos from the design reference, not real staff.
// Before launch, put portrait photos (about 640×900) in /public/images/team/ and update every line.
export const members: Member[] = [
  { name: "Sara Khan", role: "Founder", photo: "/images/team/placeholder-1.jpg" },
  { name: "Omar Malik", role: "Automation engineer", photo: "/images/team/placeholder-2.jpg" },
  { name: "Lina Shah", role: "AI solutions architect", photo: "/images/team/placeholder-3.jpg" },
  { name: "Daniel Reed", role: "Client success", photo: "/images/team/placeholder-4.jpg" },
];
