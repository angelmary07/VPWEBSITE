import React, { useMemo, useState } from 'react';
import { MentorshipSession, SessionStatus, UserProfile } from '../types';

interface MentorshipViewProps {
  user: UserProfile;
  sessions: MentorshipSession[];
  onUpdateStatus: (id: string, status: SessionStatus, notes?: string) => void;
  onOpenBookFlow: () => void;
}

export const MentorshipView: React.FC<MentorshipViewProps> = ({
  user,
  sessions,
  onUpdateStatus,
  onOpenBookFlow,
}) => {
  const [tab, setTab] = useState<'all' | 'upcoming' | 'pending' | 'completed'>('all');
  const [activeMeetingSession, setActiveMeetingSession] = useState<MentorshipSession | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const filtered = useMemo(() => {
    if (tab === 'all') return sessions;
    return sessions.filter((s) => s.status === tab);
  }, [sessions, tab]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-md text-on-surface">
            1:1 Mentorship Sessions
          </h1>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Manage mock interviews, resume critiques, and career advisory calls across Kingsley University.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenBookFlow}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            calendar_add_on
          </span>
          <span>Book New Session</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-container border border-outline-variant/40 w-fit overflow-x-auto max-w-full">
        {(
          [
            { id: 'all', label: `All (${sessions.length})` },
            { id: 'upcoming', label: `Confirmed (${sessions.filter((s) => s.status === 'upcoming').length})` },
            { id: 'pending', label: `Pending (${sessions.filter((s) => s.status === 'pending').length})` },
            { id: 'completed', label: `Completed (${sessions.filter((s) => s.status === 'completed').length})` },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-1.5 rounded-md font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === item.id
                ? 'bg-surface-container-lowest text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Sessions List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-12 text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-4xl text-outline" aria-hidden="true">
            event_busy
          </span>
          <h2 className="font-headline text-headline-sm text-on-surface">
            No sessions in this view
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Browse the Kingsley Alumni Directory to schedule a 30-minute 1:1 mentorship call.
          </p>
          <button
            type="button"
            onClick={onOpenBookFlow}
            className="mt-1 px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer"
          >
            Book 1:1 Session
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((ses) => (
            <article
              key={ses.id}
              className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-body-sm text-on-surface-variant tabular-nums">
                      {ses.date} · {ses.timeSlot}
                    </p>
                    <h2 className="font-title text-title-lg text-on-surface mt-1">
                      {ses.topic}
                    </h2>
                  </div>
                  <span
                    className={`font-label text-label-sm px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 ${
                      ses.status === 'upcoming'
                        ? 'bg-success-container text-on-success-container'
                        : ses.status === 'pending'
                        ? 'bg-warning-container text-on-warning-container'
                        : ses.status === 'completed'
                        ? 'bg-lavender-container text-on-lavender-container'
                        : 'bg-error-container text-on-error-container'
                    }`}
                  >
                    {ses.status === 'upcoming'
                      ? 'Confirmed'
                      : ses.status === 'pending'
                      ? 'Pending Approval'
                      : ses.status === 'completed'
                      ? 'Completed'
                      : 'Cancelled'}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-body-sm text-on-surface-variant flex-wrap">
                  <span className="font-medium text-on-surface">{ses.mentorName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ses.mentorRole}, {ses.mentorCompany}</span>
                </div>

                <p className="font-body text-body-sm text-on-surface-variant">
                  Mentee: <span className="text-on-surface font-medium">{ses.studentName}</span> ({ses.studentCohort})
                </p>

                {ses.notes && (
                  <p className="font-body text-body-sm text-on-surface-variant bg-surface-container-low rounded-xl p-3.5 border border-outline-variant/40">
                    {ses.notes}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-outline-variant/40 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-body-sm text-outline truncate max-w-[220px]">
                  {ses.meetingLink}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  {ses.status === 'pending' && (user.role === 'alumni' || user.role === 'officer') && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(ses.id, 'upcoming')}
                      className="px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-primary-container cursor-pointer"
                    >
                      Accept Request
                    </button>
                  )}

                  {ses.status === 'upcoming' && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMeetingSession(ses);
                          setNoteDraft(ses.notes || '');
                        }}
                        className="px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-primary-container cursor-pointer"
                      >
                        Session Room
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(ses.id, 'cancelled')}
                        className="px-3 py-1.5 rounded-full border border-outline-variant font-label text-label-sm text-on-surface-variant hover:text-error cursor-pointer"
                      >
                        Cancel
                      </button>
                    </>
                  )}

                  {ses.status === 'pending' && user.role === 'student' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(ses.id, 'cancelled')}
                      className="px-3 py-1.5 rounded-full border border-outline-variant font-label text-label-sm text-on-surface-variant hover:text-error cursor-pointer"
                    >
                      Withdraw
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Interactive Session Room & Notes Modal */}
      {activeMeetingSession && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="session-room-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/45 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-2xl bg-surface-container-lowest border border-outline-variant/60 p-7 shadow-xl flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-label-sm text-primary">Kingsley GradLink Virtual Room</p>
                <h2 id="session-room-title" className="font-headline text-headline-sm text-on-surface mt-1">
                  {activeMeetingSession.topic}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  {activeMeetingSession.mentorName} · {activeMeetingSession.studentName} ·{' '}
                  <span className="font-mono tabular-nums">
                    {activeMeetingSession.date} {activeMeetingSession.timeSlot}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveMeetingSession(null)}
                aria-label="Close session room"
                className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
              </button>
            </div>

            <div className="rounded-xl bg-primary text-on-primary p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-title text-title-sm text-gold-container">Ready to connect</p>
                <p className="font-mono text-body-sm text-on-primary-container mt-1 break-all">
                  {activeMeetingSession.meetingLink}
                </p>
              </div>
              <span className="material-symbols-outlined text-3xl text-gold-container shrink-0" aria-hidden="true">
                videocam
              </span>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Session Takeaways &amp; Action Items</span>
              <textarea
                rows={4}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Capture key interview feedback, referral links, or next steps..."
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant p-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveMeetingSession(null)}
                className="px-4 py-2 rounded-full border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateStatus(activeMeetingSession.id, 'completed', noteDraft);
                  setActiveMeetingSession(null);
                }}
                className="px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container cursor-pointer"
              >
                Mark Session Completed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
