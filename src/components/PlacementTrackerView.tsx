import React, { useMemo, useState } from 'react';
import { ApplicationStage, PlacementApplication, UserProfile } from '../types';

interface PlacementTrackerViewProps {
  user: UserProfile;
  applications: PlacementApplication[];
  onAdvanceStage: (id: string, nextStage: ApplicationStage) => void;
  onToggleVerify: (id: string) => void;
  onOpenNewModal: () => void;
}

const STAGES: ApplicationStage[] = ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Accepted'];

export const PlacementTrackerView: React.FC<PlacementTrackerViewProps> = ({
  user,
  applications,
  onAdvanceStage,
  onToggleVerify,
  onOpenNewModal,
}) => {
  const [stageFilter, setStageFilter] = useState<'All' | ApplicationStage>('All');
  const [search, setSearch] = useState('');

  const visibleApps = useMemo(() => {
    return applications.filter((app) => {
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        app.company.toLowerCase().includes(q) ||
        app.role.toLowerCase().includes(q) ||
        app.studentName.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q);
      const matchesStage = stageFilter === 'All' || app.stage === stageFilter;
      return matchesQuery && matchesStage;
    });
  }, [applications, search, stageFilter]);

  const handleExportCsv = () => {
    const header = [
      'Application ID',
      'Company',
      'Role',
      'Type',
      'Candidate',
      'Department',
      'Compensation',
      'Stage',
      'Applied Date',
      'Next Milestone',
      'Officer Verified',
    ];
    const rows = visibleApps.map((a) => [
      a.id,
      a.company,
      a.role,
      a.type,
      a.studentName,
      a.studentDept,
      a.compensation,
      a.stage,
      a.appliedDate,
      a.nextMilestone,
      a.verifiedByOfficer ? 'Yes' : 'Pending',
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'kingsley-gradlink-placements.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getNextStage = (stage: ApplicationStage): ApplicationStage | null => {
    const idx = STAGES.indexOf(stage);
    return idx >= 0 && idx < STAGES.length - 1 ? STAGES[idx + 1] : null;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-md text-on-surface">
            Live Placement Tracker
          </h1>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            {user.role === 'officer'
              ? 'Verify student offers, monitor interview stages, and export placement cell records.'
              : user.role === 'alumni'
              ? 'Monitor candidate progress on alumni-referred campus roles.'
              : 'Track every application from campus submission through final offer acceptance.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-md hover:bg-surface-container transition-colors whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              download
            </span>
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={onOpenNewModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>{user.role === 'alumni' ? 'Submit Referral' : 'Log Application'}</span>
          </button>
        </div>
      </div>

      {/* Stage Distribution Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {STAGES.map((stage) => {
          const count = applications.filter((a) => a.stage === stage).length;
          const active = stageFilter === stage;
          return (
            <button
              key={stage}
              type="button"
              onClick={() => setStageFilter(active ? 'All' : stage)}
              className={`rounded-xl p-4 border text-left transition-colors cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container-lowest border-outline-variant/50 hover:border-primary/50'
              }`}
            >
              <span
                className={`font-label text-label-sm block ${
                  active ? 'text-gold-container' : 'text-on-surface-variant'
                }`}
              >
                {stage}
              </span>
              <span className="font-headline text-headline-md tabular-nums mt-1 block">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter Row */}
      <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
            placeholder="Filter by company, role, candidate, or ID..."
            aria-label="Filter applications"
            className="w-full rounded-lg bg-surface-container-low border border-outline-variant/60 pl-11 pr-4 py-2 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-container border border-outline-variant/40 overflow-x-auto">
          {(['All', ...STAGES] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStageFilter(s)}
              className={`px-3 py-1.5 rounded-md font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                stageFilter === s
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* High-Density Placement Table */}
      <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/50 overflow-hidden">
        {visibleApps.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center gap-3">
            <span className="material-symbols-outlined text-4xl text-outline" aria-hidden="true">
              work_outline
            </span>
            <h2 className="font-headline text-headline-sm text-on-surface">
              No placement records match your filter
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Adjust your search criteria or log a new application entry.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setStageFilter('All');
              }}
              className="mt-1 px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer"
            >
              Show All Records
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/50 text-label-sm font-label text-on-surface-variant">
                  <th className="py-3.5 px-5">ID</th>
                  <th className="py-3.5 px-4">Company &amp; Role</th>
                  <th className="py-3.5 px-4">Candidate</th>
                  <th className="py-3.5 px-4 text-right">Compensation</th>
                  <th className="py-3.5 px-4">Stage</th>
                  <th className="py-3.5 px-4">Next Milestone</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/40 text-body-md">
                {visibleApps.map((app) => {
                  const nextStage = getNextStage(app.stage);
                  return (
                    <tr
                      key={app.id}
                      className="hover:bg-surface-container-low/60 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-mono text-body-sm text-on-surface-variant tabular-nums whitespace-nowrap">
                        {app.id}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-title text-title-sm text-on-surface">{app.company}</p>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {app.role} · {app.location}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <p className="font-body text-body-md text-on-surface">{app.studentName}</p>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {app.studentDept}
                          {app.referredBy ? ` · Ref: ${app.referredBy}` : ''}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-body-sm text-on-surface tabular-nums whitespace-nowrap">
                        {app.compensation}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block font-label text-label-sm px-2.5 py-1 rounded-md ${
                            app.stage === 'Accepted' || app.stage === 'Offer'
                              ? 'bg-success-container text-on-success-container'
                              : app.stage === 'Interview'
                              ? 'bg-lavender-container text-on-lavender-container'
                              : 'bg-surface-container-high text-on-surface-variant'
                          }`}
                        >
                          {app.stage}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-body-sm text-on-surface-variant">
                        <p>{app.nextMilestone}</p>
                        <p className="text-outline">
                          {app.verifiedByOfficer ? 'Verified by Placement Cell' : 'Verification pending'}
                        </p>
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {user.role === 'officer' && (
                            <button
                              type="button"
                              onClick={() => onToggleVerify(app.id)}
                              className={`px-3 py-1 rounded-full font-label text-label-sm border transition-colors cursor-pointer ${
                                app.verifiedByOfficer
                                  ? 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
                                  : 'border-success text-success hover:bg-success-container/40'
                              }`}
                            >
                              {app.verifiedByOfficer ? 'Verified' : 'Verify Offer'}
                            </button>
                          )}
                          {nextStage && (
                            <button
                              type="button"
                              onClick={() => onAdvanceStage(app.id, nextStage)}
                              className="px-3 py-1 rounded-full bg-lavender-container text-on-lavender-container font-label text-label-sm hover:bg-secondary-container transition-colors cursor-pointer"
                            >
                              Advance to {nextStage}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
