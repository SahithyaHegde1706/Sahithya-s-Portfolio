export interface HackathonEntry {
  name: string;
  event?: string;
  organizer?: string;
  date?: string;
  result?: string;
  description?: string;
  technologies?: string[];
  isPendingConfirmation?: boolean;
}

export interface CertificateEntry {
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  isPendingConfirmation?: boolean;
}

export interface HackathonsData {
  hackathons: HackathonEntry[];
  certificates: CertificateEntry[];
  otherParticipation: string[];
}

/**
 * Hackathons & Participation Data for Sahithya Hegde.
 *
 * Update this file with your actual hackathon results, certificates, and participation records.
 * Entries marked with `isPendingConfirmation: true` display a friendly placeholder badge.
 */
export const HACKATHONS_DATA: HackathonsData = {
  hackathons: [
    {
      name: "[ Hackathon Name - Pending ]",
      event: "Hackathon Event",
      organizer: "Organizer Pending Confirmation",
      date: "Date TBD",
      result: "Result / Position Pending",
      description: "Update this entry with your actual hackathon details, project built, and outcome.",
      technologies: ["Next.js", "TypeScript"],
      isPendingConfirmation: true,
    },
  ],
  certificates: [
    {
      title: "[ Certificate Title � Pending ]",
      issuer: "Issuer / Platform Pending",
      date: "Date TBD",
      credentialId: undefined,
      isPendingConfirmation: true,
    },
  ],
  otherParticipation: [
    "[ Add technical events, workshops, meetups, and open-source contributions here ]",
  ],
};
