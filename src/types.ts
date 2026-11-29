export type UserRole = 'student' | 'alumni' | 'officer';

export type PortalView =
  | 'overview'
  | 'alumni'
  | 'placements'
  | 'mentorship'
  | 'drives';

export interface UserProfile {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  department: string;
  cohort: string;
  title: string;
  avatarUrl?: string;
}

export interface AlumniMentor {
  id: string;
  name: string;
  gradYear: number;
  department: string;
  role: string;
  company: string;
  location: string;
  industry: string;
  expertise: string[];
  bio: string;
  sessionsCompleted: number;
  availableSlots: string[];
  acceptingMentees: boolean;
  avatarUrl?: string;
  linkedinHandle: string;
}

export type SessionStatus = 'upcoming' | 'pending' | 'completed' | 'cancelled';

export interface MentorshipSession {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorRole: string;
  mentorCompany: string;
  studentName: string;
  studentCohort: string;
  topic: string;
  date: string;
  timeSlot: string;
  status: SessionStatus;
  meetingLink: string;
  notes?: string;
}

export type ApplicationStage =
  | 'Applied'
  | 'Shortlisted'
  | 'Interview'
  | 'Offer'
  | 'Accepted';

export interface PlacementApplication {
  id: string;
  company: string;
  role: string;
  type: 'Full-Time' | 'Internship';
  location: string;
  compensation: string;
  studentName: string;
  studentDept: string;
  stage: ApplicationStage;
  appliedDate: string;
  nextMilestone: string;
  verifiedByOfficer: boolean;
  referredBy?: string;
}

export interface CampusDrive {
  id: string;
  company: string;
  role: string;
  type: 'Full-Time' | 'Internship';
  location: string;
  compensation: string;
  eligibleDepartments: string[];
  deadline: string;
  driveDate: string;
  openings: number;
  applicantsCount: number;
  status: 'Open' | 'Closing Soon' | 'Interviewing' | 'Completed';
  coordinator: string;
  description: string;
}

export interface DepartmentPlacementStat {
  department: string;
  code: string;
  graduatingStudents: number;
  placedStudents: number;
  medianPackage: string;
  topRecruiters: string[];
}
