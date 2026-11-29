import React, { useState } from 'react';
import {
  AlumniMentor,
  ApplicationStage,
  CampusDrive,
  MentorshipSession,
  PlacementApplication,
  UserProfile,
} from '../types';

interface BookMentorshipModalProps {
  user: UserProfile;
  alumni: AlumniMentor[];
  initialMentor: AlumniMentor | null;
  onClose: () => void;
  onConfirm: (session: MentorshipSession) => void;
}

export const BookMentorshipModal: React.FC<BookMentorshipModalProps> = ({
  user,
  alumni,
  initialMentor,
  onClose,
  onConfirm,
}) => {
  const availableMentors = alumni.filter((m) => m.acceptingMentees);
  const [selectedMentorId, setSelectedMentorId] = useState<string>(
    initialMentor?.id ?? availableMentors[0]?.id ?? ''
  );
  const mentor = alumni.find((m) => m.id === selectedMentorId) ?? availableMentors[0];

  const [slot, setSlot] = useState<string>(mentor?.availableSlots[0] ?? 'Thu 18:00');
  const [date, setDate] = useState<string>('Dec 09, 2026');
  const [topic, setTopic] = useState<string>(mentor?.expertise[0] ?? 'Resume & Mock Interview');
  const [notes, setNotes] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mentor) return;
    onConfirm({
      id: `ses-${Date.now().toString().slice(-4)}`,
      mentorId: mentor.id,
      mentorName: mentor.name,
      mentorRole: mentor.role,
      mentorCompany: mentor.company,
      studentName: user.role === 'student' ? user.name : 'Aarav Mehta',
      studentCohort: user.role === 'student' ? user.cohort : 'CSE 2027',
      topic: topic.trim() || '1:1 Career Mentorship',
      date,
      timeSlot: `${slot.split(' ')[1] || slot} IST`,
      status: 'pending',
      meetingLink: `https://meet.kingsley.edu/gradlink/${mentor.name.toLowerCase().split(' ')[0]}-${Date.now().toString().slice(-3)}`,
      notes: notes.trim() || undefined,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/45 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-2xl bg-surface-container-lowest border border-outline-variant/60 p-7 shadow-xl flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-label text-label-sm text-primary">1:1 Mentorship Booking</p>
            <h2 id="book-modal-title" className="font-headline text-headline-sm text-on-surface mt-0.5">
              Schedule Alumni Session
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">Select Alumni Mentor</span>
            <select
              value={selectedMentorId}
              onChange={(e) => {
                const next = alumni.find((m) => m.id === e.target.value);
                setSelectedMentorId(e.target.value);
                if (next?.availableSlots[0]) setSlot(next.availableSlots[0]);
                if (next?.expertise[0]) setTopic(next.expertise[0]);
              }}
              className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              {availableMentors.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} — {m.role}, {m.company} (&apos;{String(m.gradYear).slice(-2)})
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Preferred Date</span>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Available Slot</span>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                {(mentor?.availableSlots.length ? mentor.availableSlots : ['Thu 18:00', 'Sat 11:00']).map((s) => (
                  <option key={s} value={s}>{s} IST</option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">Session Topic</span>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. System Design Mock Interview"
              className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">Context Note for Mentor (Optional)</span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share target roles, resume links, or specific questions..."
              className="w-full rounded-lg bg-surface-container-low border border-outline-variant p-3 text-body-md text-on-surface focus:border-primary focus:outline-none"
            />
          </label>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container cursor-pointer"
            >
              Send Booking Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface LogApplicationModalProps {
  user: UserProfile;
  onClose: () => void;
  onConfirm: (app: PlacementApplication) => void;
}

export const LogApplicationModal: React.FC<LogApplicationModalProps> = ({
  user,
  onClose,
  onConfirm,
}) => {
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [type, setType] = useState<'Full-Time' | 'Internship'>('Full-Time');
  const [location, setLocation] = useState('Bengaluru');
  const [compensation, setCompensation] = useState('₹24.0 LPA');
  const [stage, setStage] = useState<ApplicationStage>('Applied');
  const [milestone, setMilestone] = useState('Online Assessment · Dec 12');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !roleTitle.trim()) return;
    onConfirm({
      id: `APP-2026-${Math.floor(100 + Math.random() * 899)}`,
      company: company.trim(),
      role: roleTitle.trim(),
      type,
      location: location.trim() || 'Remote',
      compensation: compensation.trim() || 'Competitive',
      studentName: user.role === 'student' ? user.name : 'Aarav Mehta',
      studentDept: 'CSE',
      stage,
      appliedDate: 'Nov 29, 2026',
      nextMilestone: milestone.trim() || 'Awaiting shortlist',
      verifiedByOfficer: user.role === 'officer',
      referredBy: user.role === 'alumni' ? `${user.name} ’22` : undefined,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="log-app-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/45 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-2xl bg-surface-container-lowest border border-outline-variant/60 p-7 shadow-xl flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-label text-label-sm text-primary">Placement Tracker</p>
            <h2 id="log-app-title" className="font-headline text-headline-sm text-on-surface mt-0.5">
              {user.role === 'alumni' ? 'Submit Alumni Referral' : 'Log Placement Application'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Company</span>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Figma"
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Role Title</span>
              <input
                type="text"
                required
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="e.g. Frontend Engineer"
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Type</span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as 'Full-Time' | 'Internship')}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Internship">Internship</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Location</span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Package / Stipend</span>
              <input
                type="text"
                value={compensation}
                onChange={(e) => setCompensation(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Current Stage</span>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as ApplicationStage)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="Applied">Applied</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Accepted">Accepted</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Next Milestone</span>
              <input
                type="text"
                value={milestone}
                onChange={(e) => setMilestone(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container cursor-pointer"
            >
              Save Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface CreateDriveModalProps {
  user: UserProfile;
  onClose: () => void;
  onConfirm: (drive: CampusDrive) => void;
}

export const CreateDriveModal: React.FC<CreateDriveModalProps> = ({
  user,
  onClose,
  onConfirm,
}) => {
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [compensation, setCompensation] = useState('₹26.0 LPA');
  const [location, setLocation] = useState('Bengaluru');
  const [deadline, setDeadline] = useState('Dec 24, 2026');
  const [driveDate, setDriveDate] = useState('Jan 12, 2027');
  const [openings, setOpenings] = useState(5);
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !roleTitle.trim()) return;
    onConfirm({
      id: `DRV-${Math.floor(905 + Math.random() * 90)}`,
      company: company.trim(),
      role: roleTitle.trim(),
      type: 'Full-Time',
      location: location.trim() || 'Hybrid',
      compensation: compensation.trim() || 'Competitive',
      eligibleDepartments: ['CSE', 'ECE', 'Data Science'],
      deadline,
      driveDate,
      openings: Number(openings) || 4,
      applicantsCount: 0,
      status: 'Open',
      coordinator: user.name,
      description:
        description.trim() ||
        'Campus recruiting drive open to eligible Kingsley University graduating candidates.',
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-drive-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/45 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-2xl bg-surface-container-lowest border border-outline-variant/60 p-7 shadow-xl flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-label text-label-sm text-primary">Kingsley Hiring Partners</p>
            <h2 id="create-drive-title" className="font-headline text-headline-sm text-on-surface mt-0.5">
              {user.role === 'officer' ? 'Publish Campus Drive' : 'Refer a Campus Hiring Drive'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Partner Company</span>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Datadog"
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Role Title</span>
              <input
                type="text"
                required
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="e.g. Solutions Engineer"
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Compensation</span>
              <input
                type="text"
                value={compensation}
                onChange={(e) => setCompensation(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Location</span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Openings</span>
              <input
                type="number"
                min={1}
                value={openings}
                onChange={(e) => setOpenings(Number(e.target.value))}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Application Deadline</span>
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Drive Date</span>
              <input
                type="text"
                value={driveDate}
                onChange={(e) => setDriveDate(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">Drive Description</span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Outline eligibility criteria, assessment rounds, and role scope..."
              className="w-full rounded-lg bg-surface-container-low border border-outline-variant p-3 text-body-md text-on-surface focus:border-primary focus:outline-none"
            />
          </label>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container cursor-pointer"
            >
              Publish Drive
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
