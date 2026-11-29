import React from 'react';
import {
  AlumniMentor,
  CampusDrive,
  MentorshipSession,
  PlacementApplication,
  PortalView,
  UserProfile,
} from '../types';
import { ResilientImage } from './ResilientImage';

interface OverviewViewProps {
  user: UserProfile;
  alumni: AlumniMentor[];
  sessions: MentorshipSession[];
  applications: PlacementApplication[];
  drives: CampusDrive[];
  onNavigate: (view: PortalView) => void;
  onBookMentor: (mentor: AlumniMentor) => void;
  onUpdateSessionStatus: (sessionId: string, status: MentorshipSession['status']) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  user,
  alumni,
  sessions,
  applications,
  drives,
  onNavigate,
  onBookMentor,
  onUpdateSessionStatus,
}) => {
  const upcomingSessions = sessions.filter((s) => s.status === 'upcoming' || s.status === 'pending');
  const activeApps =
    user.role === 'student'
      ? applications.filter((a) => a.studentName.toLowerCase().includes(user.name.split(' ')[0].toLowerCase()) || a.studentName === 'Aarav Mehta')
      : applications;

  const offersCount = activeApps.filter((a) => a.stage === 'Offer' || a.stage === 'Accepted').length;
  const interviewsCount = activeApps.filter((a) => a.stage === 'Interview').length;
  const openDrivesCount = drives.filter((d) => d.status === 'Open' || d.status === 'Closing Soon').length;

  const kpiCards =
    user.role === 'officer'
      ? [
          { label: 'Cohort Placement Rate', value: '92.1%', note: '548 of 595 graduating seniors' },
          { label: 'Active Hiring Drives', value: `${openDrivesCount}`, note: `${drives.length} scheduled this quarter` },
          { label: 'Offers Under Review', value: `${applications.filter((a) => !a.verifiedByOfficer || a.stage === 'Offer').length}`, note: 'Placement Cell verification queue' },
          { label: 'Verified Alumni Mentors', value: `${alumni.filter((a) => a.acceptingMentees).length} / 2.5K+`, note: 'Active 1:1 campus mentoring' },
        ]
      : user.role === 'alumni'
      ? [
          { label: 'Pending Mentorship Requests', value: `${sessions.filter((s) => s.status === 'pending').length}`, note: 'Awaiting your slot confirmation' },
          { label: 'Upcoming 1:1 Sessions', value: `${sessions.filter((s) => s.status === 'upcoming').length}`, note: 'Scheduled with Kingsley seniors' },
          { label: 'Referrals Tracked', value: `${applications.filter((a) => a.referredBy).length}`, note: 'Active student applications' },
          { label: 'Sessions Completed', value: '34', note: 'Class of 2022 mentor record' },
        ]
      : [
          { label: 'Active Applications', value: `${activeApps.length}`, note: `${interviewsCount} in interview stage` },
          { label: 'Offers Received', value: `${offersCount}`, note: 'Verified by Placement Cell' },
          { label: 'Scheduled Mentorships', value: `${upcomingSessions.length}`, note: 'Upcoming 1:1 alumni sessions' },
          { label: 'Open Campus Drives', value: `${openDrivesCount}`, note: 'Eligible for your department' },
        ];

  return (
    <div className="flex flex-col gap-8">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-primary text-on-primary p-7 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-label text-label-md text-gold-container mb-2">
            {user.role === 'officer'
              ? 'Career & Placement Cell Console'
              : user.role === 'alumni'
              ? 'Verified Alumni Mentor Workspace'
              : 'Graduating Candidate Workspace'}
          </p>
          <h1 className="font-headline text-[28px] leading-[36px] lg:text-headline-lg text-on-primary text-balance">
            Welcome back, {user.name}.
          </h1>
          <p className="font-body text-body-md text-on-primary-container mt-2 text-pretty">
            {user.role === 'officer'
              ? 'Oversee campus hiring drives, verify candidate offers, and monitor department-wide placement momentum.'
              : user.role === 'alumni'
              ? 'Review incoming 1:1 mentorship bookings, guide final-year candidates, and track your alumni referrals.'
              : 'Track your live placement pipeline, prepare with verified Kingsley alumni, and stay ahead of upcoming drive deadlines.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('alumni')}
            className="px-5 py-2.5 rounded-full bg-gold-container text-on-gold-container font-label text-label-md hover:bg-gold-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore Alumni Mentors
          </button>
          <button
            type="button"
            onClick={() => onNavigate('placements')}
            className="px-5 py-2.5 rounded-full border border-inverse-primary/40 text-on-primary font-label text-label-md hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Placement Tracker
          </button>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section aria-label="Key metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 p-5 flex flex-col justify-between gap-3"
          >
            <span className="font-label text-label-md text-on-surface-variant">{kpi.label}</span>
            <p className="font-headline text-headline-lg text-primary tabular-nums">{kpi.value}</p>
            <p className="font-body text-body-sm text-on-surface-variant">{kpi.note}</p>
          </div>
        ))}
      </section>

      {/* Two-Column Operational Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Live Placement Pipeline */}
        <section className="xl:col-span-7 rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-6 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-headline-sm text-on-surface">
                {user.role === 'officer' ? 'Recent Candidate Activity' : 'Placement Pipeline'}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                Live application stages and upcoming milestones
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('placements')}
              className="font-label text-label-md text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open full tracker
            </button>
          </div>

          <div className="divide-y divide-outline-variant/40">
            {activeApps.slice(0, 4).map((app) => (
              <div key={app.id} className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-title text-title-md text-on-surface">{app.company}</span>
                    <span className="text-outline-variant" aria-hidden="true">·</span>
                    <span className="font-body text-body-md text-on-surface-variant">{app.role}</span>
                  </div>
                  <div className="flex items-center gap-2 text-body-sm text-on-surface-variant mt-1 flex-wrap">
                    <span className="font-mono tabular-nums">{app.compensation}</span>
                    <span aria-hidden="true">·</span>
                    <span>{app.nextMilestone}</span>
                    {app.referredBy && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Ref: {app.referredBy}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`font-label text-label-sm px-2.5 py-1 rounded-md whitespace-nowrap ${
                      app.stage === 'Offer' || app.stage === 'Accepted'
                        ? 'bg-success-container text-on-success-container'
                        : app.stage === 'Interview'
                        ? 'bg-lavender-container text-on-lavender-container'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {app.stage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Upcoming Mentorship Sessions */}
        <section className="xl:col-span-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-6 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-headline-sm text-on-surface">
                Mentorship Schedule
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                1:1 alumni career advisory sessions
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('mentorship')}
              className="font-label text-label-md text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Manage all
            </button>
          </div>

          {upcomingSessions.length === 0 ? (
            <div className="py-8 text-center flex flex-col items-center gap-3">
              <p className="font-body text-body-md text-on-surface-variant">
                No upcoming mentorship sessions scheduled yet.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('alumni')}
                className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer"
              >
                Book 1:1 Session
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {upcomingSessions.slice(0, 3).map((ses) => (
                <div
                  key={ses.id}
                  className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/40 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-title text-title-sm text-on-surface">{ses.topic}</p>
                    <span
                      className={`font-label text-label-sm px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 ${
                        ses.status === 'upcoming'
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-warning-container text-on-warning-container'
                      }`}
                    >
                      {ses.status === 'upcoming' ? 'Confirmed' : 'Pending'}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {user.role === 'alumni' ? `${ses.studentName} · ${ses.studentCohort}` : `${ses.mentorName} · ${ses.mentorCompany}`}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="font-mono text-body-sm text-primary tabular-nums">
                      {ses.date} · {ses.timeSlot}
                    </span>
                    {user.role === 'alumni' && ses.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => onUpdateSessionStatus(ses.id, 'upcoming')}
                        className="font-label text-label-sm text-primary hover:underline cursor-pointer"
                      >
                        Confirm slot
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Featured Alumni Mentors Row */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Verified Alumni Mentors
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Book focused 30-minute mock interviews and portfolio reviews
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('alumni')}
            className="font-label text-label-md text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Browse directory
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {alumni.slice(0, 3).map((mentor) => (
            <article
              key={mentor.id}
              className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <ResilientImage
                  src={mentor.avatarUrl}
                  alt={mentor.name}
                  fallbackLabel={mentor.name}
                  variant="avatar"
                  className="w-12 h-12 rounded-full object-cover border border-outline-variant/50 shrink-0"
                  fallbackClassName="w-12 h-12 rounded-full border border-outline-variant/50 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-on-surface truncate">{mentor.name}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {mentor.role} · {mentor.company}
                  </p>
                  <p className="font-body text-body-sm text-outline mt-0.5">
                    Class of {mentor.gradYear} · {mentor.department}
                  </p>
                </div>
              </div>

              <p className="font-body text-body-sm text-on-surface-variant line-clamp-2">
                {mentor.bio}
              </p>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant/40">
                <span className="font-mono text-body-sm text-on-surface-variant tabular-nums">
                  {mentor.sessionsCompleted} sessions
                </span>
                <button
                  type="button"
                  onClick={() => onBookMentor(mentor)}
                  className="px-4 py-1.5 rounded-full bg-lavender-container text-on-lavender-container font-label text-label-md hover:bg-secondary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book 1:1
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
