import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/seedData';
import { PortalView, UserProfile, UserRole } from '../types';
import { ResilientImage } from './ResilientImage';

interface PortalLayoutProps {
  user: UserProfile;
  activeView: PortalView;
  onNavigate: (view: PortalView) => void;
  onSwitchRole: (role: UserRole) => void;
  onLogout: () => void;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: PortalView; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: 'space_dashboard' },
  { id: 'alumni', label: 'Alumni Network', icon: 'groups' },
  { id: 'placements', label: 'Placement Tracker', icon: 'work_history' },
  { id: 'mentorship', label: 'Mentorship', icon: 'event_available' },
  { id: 'drives', label: 'Campus Drives', icon: 'domain' },
];

const VIEW_TITLES: Record<PortalView, string> = {
  overview: 'Overview',
  alumni: 'Alumni Network',
  placements: 'Placement Tracker',
  mentorship: 'Mentorship Sessions',
  drives: 'Campus Drives & Outcomes',
};

export const PortalLayout: React.FC<PortalLayoutProps> = ({
  user,
  activeView,
  onNavigate,
  onSwitchRole,
  onLogout,
  primaryActionLabel,
  onPrimaryAction,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const roleLabel =
    user.role === 'student'
      ? 'Student Portal'
      : user.role === 'alumni'
      ? 'Alumni Mentor'
      : 'Placement Officer';

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-5 bg-surface-container-low border-r border-outline-variant/60">
      <div className="flex flex-col gap-6">
        {/* Brand Lockup */}
        <div className="flex items-center gap-3 px-2">
          <ResilientImage
            src={BRAND_ASSETS.logoUrl}
            alt="GradLink Kingsley University emblem"
            fallbackLabel="Kingsley University"
            variant="emblem"
            className="w-10 h-10 rounded-lg object-cover border border-gold-accent/50 bg-surface-container-lowest shrink-0"
            fallbackClassName="w-10 h-10 rounded-lg border border-gold-accent/50 shrink-0"
          />
          <div className="min-w-0">
            <span className="font-headline text-title-lg text-primary block leading-tight truncate">
              GradLink
            </span>
            <span className="font-label text-label-sm text-on-surface-variant block truncate">
              Kingsley University
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Primary navigation" className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer text-left ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Account & Role Switcher */}
      <div className="flex flex-col gap-4 pt-5 border-t border-outline-variant/60">
        <div>
          <p className="font-label text-label-sm text-on-surface-variant mb-2 px-1">
            Switch Portal Role
          </p>
          <div
            role="group"
            aria-label="Switch active role"
            className="grid grid-cols-3 p-1 rounded-lg bg-surface-container border border-outline-variant/40 gap-1"
          >
            {(['student', 'alumni', 'officer'] as UserRole[]).map((r) => {
              const active = user.role === r;
              const label = r === 'student' ? 'Student' : r === 'alumni' ? 'Alumni' : 'Officer';
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => onSwitchRole(r)}
                  className={`px-2 py-1.5 rounded-md font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/50">
          <ResilientImage
            src={user.avatarUrl}
            alt={user.name}
            fallbackLabel={user.name}
            variant="avatar"
            className="w-10 h-10 rounded-full object-cover border border-outline-variant/50 shrink-0"
            fallbackClassName="w-10 h-10 rounded-full border border-outline-variant/50 shrink-0 text-label-md"
          />
          <div className="min-w-0 flex-1">
            <p className="font-title text-title-sm text-on-surface truncate">{user.name}</p>
            <p className="font-body text-body-sm text-on-surface-variant truncate">{roleLabel}</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Sign out"
            aria-label="Sign out"
            className="p-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              logout
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface text-on-surface flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-on-surface/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean 3-Zone Top Header */}
        <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant/50 px-6 lg:px-8 py-4 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                menu
              </span>
            </button>
            <div className="flex items-center gap-2 text-body-md min-w-0">
              <span className="font-headline text-title-md text-primary whitespace-nowrap shrink-0">
                Kingsley University
              </span>
              <span className="text-outline-variant" aria-hidden="true">/</span>
              <span className="font-title text-title-md text-on-surface truncate">
                {VIEW_TITLES[activeView]}
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-body-sm text-on-surface-variant whitespace-nowrap shrink-0">
            <span>{user.department}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{user.cohort}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onPrimaryAction}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span>{primaryActionLabel}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 px-6 lg:px-8 py-8 max-w-[1280px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
