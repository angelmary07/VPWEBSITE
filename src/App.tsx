import { useEffect, useState } from 'react';
import { AlumniDirectoryView } from './components/AlumniDirectoryView';
import { DrivesAnalyticsView } from './components/DrivesAnalyticsView';
import { LoginView } from './components/LoginView';
import { MentorshipView } from './components/MentorshipView';
import { OverviewView } from './components/OverviewView';
import { PlacementTrackerView } from './components/PlacementTrackerView';
import { PortalLayout } from './components/PortalLayout';
import {
  BookMentorshipModal,
  CreateDriveModal,
  LogApplicationModal,
} from './components/PortalModals';
import {
  DEMO_USERS,
  INITIAL_ALUMNI,
  INITIAL_APPLICATIONS,
  INITIAL_DRIVES,
  INITIAL_SESSIONS,
} from './data/seedData';
import {
  AlumniMentor,
  ApplicationStage,
  CampusDrive,
  MentorshipSession,
  PlacementApplication,
  PortalView,
  SessionStatus,
  UserProfile,
  UserRole,
} from './types';

const STORAGE_KEY = 'gradlink_kingsley_state_v1';

interface PersistedState {
  user: UserProfile | null;
  sessions: MentorshipSession[];
  applications: PlacementApplication[];
  drives: CampusDrive[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        user: parsed.user ?? null,
        sessions: parsed.sessions ?? INITIAL_SESSIONS,
        applications: parsed.applications ?? INITIAL_APPLICATIONS,
        drives: parsed.drives ?? INITIAL_DRIVES,
      };
    }
  } catch {
    // Fallback to default seed data if storage is unavailable
  }
  return {
    user: null,
    sessions: INITIAL_SESSIONS,
    applications: INITIAL_APPLICATIONS,
    drives: INITIAL_DRIVES,
  };
}

export default function App() {
  const [initial] = useState<PersistedState>(() => loadInitialState());
  const [user, setUser] = useState<UserProfile | null>(initial.user);
  const [activeView, setActiveView] = useState<PortalView>('overview');
  const [alumni] = useState<AlumniMentor[]>(INITIAL_ALUMNI);
  const [sessions, setSessions] = useState<MentorshipSession[]>(initial.sessions);
  const [applications, setApplications] = useState<PlacementApplication[]>(initial.applications);
  const [drives, setDrives] = useState<CampusDrive[]>(initial.drives);

  const [bookingMentor, setBookingMentor] = useState<AlumniMentor | null | undefined>(undefined);
  const [showLogAppModal, setShowLogAppModal] = useState(false);
  const [showCreateDriveModal, setShowCreateDriveModal] = useState(false);
  const [toast, setToast] = useState<string>('');

  useEffect(() => {
    try {
      const payload: PersistedState = { user, sessions, applications, drives };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [user, sessions, applications, drives]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? '' : prev));
    }, 3200);
  };

  if (!user) {
    return (
      <LoginView
        onLogin={(loggedInUser) => {
          setUser(loggedInUser);
          setActiveView('overview');
        }}
      />
    );
  }

  const handleSwitchRole = (role: UserRole) => {
    setUser(DEMO_USERS[role]);
    showToast(`Switched workspace to ${DEMO_USERS[role].name} (${role})`);
  };

  const handleLogout = () => {
    setUser(null);
    setBookingMentor(undefined);
    setShowLogAppModal(false);
    setShowCreateDriveModal(false);
  };

  const handleBookSessionConfirm = (newSession: MentorshipSession) => {
    setSessions((prev) => [newSession, ...prev]);
    setBookingMentor(undefined);
    setActiveView('mentorship');
    showToast(`Mentorship request sent to ${newSession.mentorName}`);
  };

  const handleUpdateSessionStatus = (id: string, status: SessionStatus, notes?: string) => {
    setSessions((prev) =>
      prev.map((ses) =>
        ses.id === id ? { ...ses, status, notes: notes !== undefined ? notes : ses.notes } : ses
      )
    );
    showToast(
      status === 'upcoming'
        ? 'Mentorship session confirmed'
        : status === 'completed'
        ? 'Session marked as completed'
        : 'Session updated'
    );
  };

  const handleAdvanceApplication = (id: string, nextStage: ApplicationStage) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              stage: nextStage,
              nextMilestone:
                nextStage === 'Accepted'
                  ? 'Onboarding Confirmed'
                  : nextStage === 'Offer'
                  ? 'Offer Letter Issued'
                  : `${nextStage} Stage Active`,
            }
          : app
      )
    );
    showToast(`Updated application ${id} to ${nextStage}`);
  };

  const handleToggleVerify = (id: string) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, verifiedByOfficer: !app.verifiedByOfficer } : app
      )
    );
    showToast(`Placement Cell verification updated for ${id}`);
  };

  const handleAddApplication = (newApp: PlacementApplication) => {
    setApplications((prev) => [newApp, ...prev]);
    setShowLogAppModal(false);
    setActiveView('placements');
    showToast(`Logged ${newApp.company} — ${newApp.role}`);
  };

  const handleApplyToDrive = (drive: CampusDrive) => {
    const newApp: PlacementApplication = {
      id: `APP-2026-${Math.floor(100 + Math.random() * 899)}`,
      company: drive.company,
      role: drive.role,
      type: drive.type,
      location: drive.location,
      compensation: drive.compensation,
      studentName: user.name,
      studentDept: user.department.includes('Computer') ? 'CSE' : 'KU',
      stage: 'Applied',
      appliedDate: 'Nov 29, 2026',
      nextMilestone: `Drive Scheduled · ${drive.driveDate}`,
      verifiedByOfficer: true,
    };
    setApplications((prev) => [newApp, ...prev]);
    setDrives((prev) =>
      prev.map((d) =>
        d.id === drive.id ? { ...d, applicantsCount: d.applicantsCount + 1 } : d
      )
    );
    showToast(`Applied to ${drive.company} campus drive`);
  };

  const handleCreateDrive = (newDrive: CampusDrive) => {
    setDrives((prev) => [newDrive, ...prev]);
    setShowCreateDriveModal(false);
    setActiveView('drives');
    showToast(`Published ${newDrive.company} campus drive`);
  };

  const primaryActionConfig = (() => {
    if (activeView === 'drives' || user.role === 'officer') {
      return {
        label: user.role === 'officer' ? 'Post Drive' : 'Refer Drive',
        onClick: () => setShowCreateDriveModal(true),
      };
    }
    if (activeView === 'placements') {
      return {
        label: user.role === 'alumni' ? 'Submit Referral' : 'Log Application',
        onClick: () => setShowLogAppModal(true),
      };
    }
    return {
      label: 'Book 1:1 Session',
      onClick: () => setBookingMentor(null),
    };
  })();

  return (
    <>
      <PortalLayout
        user={user}
        activeView={activeView}
        onNavigate={setActiveView}
        onSwitchRole={handleSwitchRole}
        onLogout={handleLogout}
        primaryActionLabel={primaryActionConfig.label}
        onPrimaryAction={primaryActionConfig.onClick}
      >
        {activeView === 'overview' && (
          <OverviewView
            user={user}
            alumni={alumni}
            sessions={sessions}
            applications={applications}
            drives={drives}
            onNavigate={setActiveView}
            onBookMentor={(mentor) => setBookingMentor(mentor)}
            onUpdateSessionStatus={handleUpdateSessionStatus}
          />
        )}

        {activeView === 'alumni' && (
          <AlumniDirectoryView
            alumni={alumni}
            onBookMentor={(mentor) => setBookingMentor(mentor)}
          />
        )}

        {activeView === 'placements' && (
          <PlacementTrackerView
            user={user}
            applications={applications}
            onAdvanceStage={handleAdvanceApplication}
            onToggleVerify={handleToggleVerify}
            onOpenNewModal={() => setShowLogAppModal(true)}
          />
        )}

        {activeView === 'mentorship' && (
          <MentorshipView
            user={user}
            sessions={sessions}
            onUpdateStatus={handleUpdateSessionStatus}
            onOpenBookFlow={() => setBookingMentor(null)}
          />
        )}

        {activeView === 'drives' && (
          <DrivesAnalyticsView
            user={user}
            drives={drives}
            applications={applications}
            onApplyToDrive={handleApplyToDrive}
            onOpenCreateDrive={() => setShowCreateDriveModal(true)}
          />
        )}
      </PortalLayout>

      {bookingMentor !== undefined && (
        <BookMentorshipModal
          user={user}
          alumni={alumni}
          initialMentor={bookingMentor}
          onClose={() => setBookingMentor(undefined)}
          onConfirm={handleBookSessionConfirm}
        />
      )}

      {showLogAppModal && (
        <LogApplicationModal
          user={user}
          onClose={() => setShowLogAppModal(false)}
          onConfirm={handleAddApplication}
        />
      )}

      {showCreateDriveModal && (
        <CreateDriveModal
          user={user}
          onClose={() => setShowCreateDriveModal(false)}
          onConfirm={handleCreateDrive}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-full bg-inverse-surface text-inverse-on-surface px-5 py-3 shadow-lg font-label text-label-md flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px] text-gold-container" aria-hidden="true">
            check_circle
          </span>
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
