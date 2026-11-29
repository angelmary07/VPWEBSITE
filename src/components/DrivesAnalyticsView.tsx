import React, { useState } from 'react';
import { DEPARTMENT_STATS } from '../data/seedData';
import { CampusDrive, PlacementApplication, UserProfile } from '../types';

interface DrivesAnalyticsViewProps {
  user: UserProfile;
  drives: CampusDrive[];
  applications: PlacementApplication[];
  onApplyToDrive: (drive: CampusDrive) => void;
  onOpenCreateDrive: () => void;
}

export const DrivesAnalyticsView: React.FC<DrivesAnalyticsViewProps> = ({
  user,
  drives,
  applications,
  onApplyToDrive,
  onOpenCreateDrive,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | CampusDrive['status']>('All');

  const visibleDrives = drives.filter(
    (d) => statusFilter === 'All' || d.status === statusFilter
  );

  const hasApplied = (drive: CampusDrive) =>
    applications.some(
      (a) =>
        a.company.toLowerCase() === drive.company.toLowerCase() &&
        a.studentName.toLowerCase().includes(user.name.split(' ')[0].toLowerCase())
    );

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-md text-on-surface">
            Campus Drives &amp; Placement Outcomes
          </h1>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Recruiting schedules from 150+ Kingsley University hiring partners and cohort statistics.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreateDrive}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add_business
          </span>
          <span>{user.role === 'officer' ? 'Post Campus Drive' : 'Refer Hiring Partner'}</span>
        </button>
      </div>

      {/* Department Placement Breakdown */}
      <section className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-6 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Cohort Placement Breakdown (Class of 2026)
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Verified placement rate and median compensation across departments
            </p>
          </div>
          <span className="font-mono text-title-md text-primary tabular-nums">
            92.1% Overall Placed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {DEPARTMENT_STATS.map((dept) => {
            const pct = Math.round((dept.placedStudents / dept.graduatingStudents) * 100);
            return (
              <div
                key={dept.code}
                className="rounded-xl bg-surface-container-low border border-outline-variant/40 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-label-md text-primary">{dept.code}</span>
                    <span className="font-mono text-title-sm text-on-surface tabular-nums">
                      {pct}%
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    {dept.department}
                  </p>
                </div>

                <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-body-sm text-on-surface-variant pt-1">
                  <span className="font-mono tabular-nums">
                    {dept.placedStudents}/{dept.graduatingStudents}
                  </span>
                  <span className="font-mono tabular-nums text-on-surface font-medium">
                    {dept.medianPackage}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Drives Filter Bar */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="font-headline text-headline-sm text-on-surface">
          Scheduled Campus Recruiting Drives
        </h2>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-container border border-outline-variant/40 overflow-x-auto">
          {(['All', 'Open', 'Closing Soon', 'Interviewing'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-md font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                statusFilter === status
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Drives Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {visibleDrives.map((drive) => {
          const alreadyApplied = hasApplied(drive);
          return (
            <article
              key={drive.id}
              className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-body-sm text-on-surface-variant tabular-nums">
                      {drive.id} · Drive Date: {drive.driveDate}
                    </p>
                    <h3 className="font-title text-title-lg text-on-surface mt-1">
                      {drive.company} — {drive.role}
                    </h3>
                  </div>
                  <span
                    className={`font-label text-label-sm px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 ${
                      drive.status === 'Open'
                        ? 'bg-success-container text-on-success-container'
                        : drive.status === 'Closing Soon'
                        ? 'bg-warning-container text-on-warning-container'
                        : 'bg-lavender-container text-on-lavender-container'
                    }`}
                  >
                    {drive.status}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-body-sm text-on-surface-variant flex-wrap">
                  <span className="font-mono text-on-surface font-medium tabular-nums">
                    {drive.compensation}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{drive.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{drive.openings} openings</span>
                  <span aria-hidden="true">·</span>
                  <span>Eligible: {drive.eligibleDepartments.join(', ')}</span>
                </div>

                <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                  {drive.description}
                </p>
              </div>

              <div className="pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-3">
                <div className="text-body-sm text-on-surface-variant">
                  Deadline: <span className="font-mono text-on-surface tabular-nums">{drive.deadline}</span> ·{' '}
                  <span className="font-mono tabular-nums">{drive.applicantsCount}</span> applicants
                </div>

                {user.role === 'student' ? (
                  <button
                    type="button"
                    disabled={alreadyApplied}
                    onClick={() => onApplyToDrive(drive)}
                    className={`px-4 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      alreadyApplied
                        ? 'bg-success-container text-on-success-container cursor-default'
                        : 'bg-primary text-on-primary hover:bg-primary-container'
                    }`}
                  >
                    {alreadyApplied ? 'Applied' : 'Apply via GradLink'}
                  </button>
                ) : (
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Coordinator: {drive.coordinator}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
