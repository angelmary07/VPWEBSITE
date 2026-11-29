import React, { useMemo, useState } from 'react';
import { AlumniMentor } from '../types';
import { ResilientImage } from './ResilientImage';

interface AlumniDirectoryViewProps {
  alumni: AlumniMentor[];
  onBookMentor: (mentor: AlumniMentor) => void;
}

export const AlumniDirectoryView: React.FC<AlumniDirectoryViewProps> = ({
  alumni,
  onBookMentor,
}) => {
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [activeMentor, setActiveMentor] = useState<AlumniMentor | null>(null);

  const departments = useMemo(() => {
    const unique = Array.from(new Set(alumni.map((a) => a.department)));
    return ['All', ...unique];
  }, [alumni]);

  const filtered = useMemo(() => {
    return alumni.filter((mentor) => {
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        mentor.name.toLowerCase().includes(q) ||
        mentor.company.toLowerCase().includes(q) ||
        mentor.role.toLowerCase().includes(q) ||
        mentor.expertise.some((e) => e.toLowerCase().includes(q));
      const matchesDept = selectedDept === 'All' || mentor.department === selectedDept;
      const matchesAvail = !onlyAvailable || mentor.acceptingMentees;
      return matchesQuery && matchesDept && matchesAvail;
    });
  }, [alumni, search, selectedDept, onlyAvailable]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-md text-on-surface">
            Kingsley Alumni Directory
          </h1>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Connect with verified graduates across engineering, product, consulting, and research.
          </p>
        </div>
        <p className="font-mono text-body-sm text-on-surface-variant tabular-nums">
          Showing {filtered.length} of {alumni.length} featured mentors
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[20px] text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          >
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, company, role, or skill..."
            aria-label="Search alumni directory"
            className="w-full rounded-lg bg-surface-container-low border border-outline-variant/60 pl-11 pr-4 py-2 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-container border border-outline-variant/40 overflow-x-auto max-w-full">
            {departments.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-1.5 rounded-md font-label text-label-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOnlyAvailable((prev) => !prev)}
            className={`px-3.5 py-2 rounded-lg border font-label text-label-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              onlyAvailable
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/60 hover:text-on-surface'
            }`}
          >
            Accepting 1:1 Only
          </button>
        </div>
      </div>

      {/* Alumni Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-12 text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-4xl text-outline" aria-hidden="true">
            person_search
          </span>
          <h2 className="font-headline text-headline-sm text-on-surface">No matching alumni found</h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Try clearing your department filter or searching a broader skill or company keyword.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedDept('All');
              setOnlyAvailable(false);
            }}
            className="mt-2 px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((mentor) => (
            <article
              key={mentor.id}
              className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <ResilientImage
                      src={mentor.avatarUrl}
                      alt={mentor.name}
                      fallbackLabel={mentor.name}
                      variant="avatar"
                      className="w-14 h-14 rounded-full object-cover border border-outline-variant/50 shrink-0"
                      fallbackClassName="w-14 h-14 rounded-full border border-outline-variant/50 shrink-0 text-title-md"
                    />
                    <div className="min-w-0">
                      <h2 className="font-title text-title-lg text-on-surface truncate">
                        {mentor.name}
                      </h2>
                      <p className="font-body text-body-md text-primary font-medium truncate">
                        {mentor.role}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant truncate">
                        {mentor.company} · {mentor.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-body-sm text-on-surface-variant flex-wrap">
                  <span>Class of {mentor.gradYear}</span>
                  <span aria-hidden="true">·</span>
                  <span>{mentor.department}</span>
                  <span aria-hidden="true">·</span>
                  <span>{mentor.industry}</span>
                </div>

                <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                  {mentor.bio}
                </p>

                <p className="font-body text-body-sm text-on-surface font-medium">
                  Topics: <span className="font-normal text-on-surface-variant">{mentor.expertise.join(' · ')}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-3">
                <div className="text-body-sm text-on-surface-variant">
                  <span className="font-mono tabular-nums font-medium text-on-surface">
                    {mentor.sessionsCompleted}
                  </span>{' '}
                  sessions ·{' '}
                  <span className={mentor.acceptingMentees ? 'text-success font-medium' : 'text-outline'}>
                    {mentor.acceptingMentees ? 'Open' : 'Paused'}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveMentor(mentor)}
                    className="px-3 py-1.5 rounded-full text-primary font-label text-label-md hover:bg-surface-container transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    disabled={!mentor.acceptingMentees}
                    onClick={() => onBookMentor(mentor)}
                    className="px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    Book 1:1
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Mentor Detail Modal */}
      {activeMentor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mentor-profile-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/45 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-2xl bg-surface-container-lowest border border-outline-variant/60 p-7 shadow-xl flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <ResilientImage
                  src={activeMentor.avatarUrl}
                  alt={activeMentor.name}
                  fallbackLabel={activeMentor.name}
                  variant="avatar"
                  className="w-16 h-16 rounded-full object-cover border border-outline-variant/60 shrink-0"
                  fallbackClassName="w-16 h-16 rounded-full border border-outline-variant/60 shrink-0 text-title-lg"
                />
                <div>
                  <h2 id="mentor-profile-title" className="font-headline text-headline-sm text-on-surface">
                    {activeMentor.name}
                  </h2>
                  <p className="font-body text-body-md text-primary font-medium">
                    {activeMentor.role}, {activeMentor.company}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Class of {activeMentor.gradYear} · {activeMentor.department}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveMentor(null)}
                aria-label="Close mentor profile"
                className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
              </button>
            </div>

            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              {activeMentor.bio}
            </p>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-outline-variant/40 text-body-sm">
              <div>
                <p className="font-label text-label-sm text-on-surface-variant">Location</p>
                <p className="font-body text-body-md text-on-surface mt-0.5">{activeMentor.location}</p>
              </div>
              <div>
                <p className="font-label text-label-sm text-on-surface-variant">Completed Sessions</p>
                <p className="font-mono text-body-md text-on-surface tabular-nums mt-0.5">
                  {activeMentor.sessionsCompleted}
                </p>
              </div>
              <div className="col-span-2">
                <p className="font-label text-label-sm text-on-surface-variant">Advisory Focus</p>
                <p className="font-body text-body-md text-on-surface mt-0.5">
                  {activeMentor.expertise.join(' · ')}
                </p>
              </div>
              <div className="col-span-2">
                <p className="font-label text-label-sm text-on-surface-variant">Weekly Availability</p>
                <p className="font-mono text-body-sm text-on-surface mt-0.5">
                  {activeMentor.availableSlots.length > 0
                    ? activeMentor.availableSlots.join('  ·  ')
                    : 'Currently at capacity for this month'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveMentor(null)}
                className="px-4 py-2 rounded-full border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                disabled={!activeMentor.acceptingMentees}
                onClick={() => {
                  const chosen = activeMentor;
                  setActiveMentor(null);
                  onBookMentor(chosen);
                }}
                className="px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container cursor-pointer disabled:opacity-50"
              >
                Book 1:1 Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
