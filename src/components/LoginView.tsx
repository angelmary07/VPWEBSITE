import React, { useState } from 'react';
import { BRAND_ASSETS, DEMO_USERS } from '../data/seedData';
import { UserProfile, UserRole } from '../types';
import { ResilientImage } from './ResilientImage';

interface LoginViewProps {
  onLogin: (user: UserProfile) => void;
}

const ROLE_EMAILS: Record<UserRole, string> = {
  student: 'aarav.mehta@kingsley.edu',
  alumni: 'ananya.menon22@alumni.kingsley.edu',
  officer: 'placements@kingsley.edu',
};

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>('student');
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState<string>(ROLE_EMAILS.student);
  const [password, setPassword] = useState<string>('kingsley2026');
  const [fullName, setFullName] = useState<string>('');
  const [department, setDepartment] = useState<string>('Computer Science & Engineering');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [infoMsg, setInfoMsg] = useState<string>('');
  const [ssoPending, setSsoPending] = useState<boolean>(false);

  const handleRoleChange = (nextRole: UserRole) => {
    setRole(nextRole);
    setEmail(ROLE_EMAILS[nextRole]);
    setErrorMsg('');
    setInfoMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid Kingsley University email address.');
      return;
    }

    if (mode === 'forgot') {
      setInfoMsg(`Password reset instructions have been sent to ${trimmedEmail}.`);
      return;
    }

    if (password.trim().length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'signup') {
      const trimmedName = fullName.trim();
      if (!trimmedName) {
        setErrorMsg('Please enter your full name to create an account.');
        return;
      }
      const base = DEMO_USERS[role];
      onLogin({
        ...base,
        id: `usr-${Date.now()}`,
        name: trimmedName,
        email: trimmedEmail,
        department,
        cohort: role === 'student' ? 'Class of 2027' : role === 'alumni' ? 'Class of 2024' : 'Career & Placement Cell',
      });
      return;
    }

    const demoUser = DEMO_USERS[role];
    if (trimmedEmail.toLowerCase() === demoUser.email.toLowerCase()) {
      onLogin(demoUser);
    } else {
      const derivedName = trimmedEmail
        .split('@')[0]
        .split(/[._]/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
      onLogin({
        ...demoUser,
        id: `usr-${Date.now()}`,
        name: derivedName || demoUser.name,
        email: trimmedEmail,
      });
    }
  };

  const handleSsoSignIn = () => {
    setErrorMsg('');
    setSsoPending(true);
    window.setTimeout(() => {
      setSsoPending(false);
      onLogin(DEMO_USERS[role]);
    }, 350);
  };

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
      {/* Left Editorial Showcase */}
      <section className="lg:col-span-6 bg-primary text-on-primary p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10 flex items-center gap-3">
          <ResilientImage
            src={BRAND_ASSETS.logoUrl}
            alt="GradLink Kingsley University emblem"
            fallbackLabel="Kingsley University"
            variant="emblem"
            className="w-11 h-11 rounded-lg object-cover border border-gold-accent/50 bg-surface-container-lowest"
            fallbackClassName="w-11 h-11 rounded-lg border border-gold-accent/50"
          />
          <div>
            <span className="font-headline text-headline-sm text-on-primary block">GradLink</span>
            <span className="font-label text-label-sm text-inverse-primary uppercase tracking-wider">
              Kingsley University
            </span>
          </div>
        </div>

        <div className="relative z-10 my-8 flex flex-col gap-6 max-w-lg">
          <span className="font-label text-label-md text-gold-container tracking-wide">
            Connect • Track • Thrive
          </span>
          <h1 className="font-headline text-[30px] leading-[38px] lg:text-display-lg text-on-primary text-balance">
            Your campus alumni network and placement tracker, all in one place.
          </h1>
          <p className="font-body text-body-lg text-on-primary-container text-pretty">
            Connect with verified Kingsley University graduates, book 1:1 mentorship sessions, and track live placement outcomes.
          </p>

          <div className="rounded-xl overflow-hidden border border-inverse-primary/25 shadow-lg bg-primary-container/60">
            <ResilientImage
              src={BRAND_ASSETS.campusHeroUrl}
              alt="Kingsley University campus at golden hour"
              fallbackLabel="Kingsley University Campus"
              variant="campus"
              className="w-full h-56 object-cover"
              fallbackClassName="w-full h-56"
            />
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-4 pt-6 border-t border-inverse-primary/20">
          <div>
            <p className="font-headline text-headline-sm text-gold-container tabular-nums">2.5K+</p>
            <p className="font-body text-body-sm text-on-primary-container">Verified Alumni</p>
          </div>
          <div>
            <p className="font-headline text-headline-sm text-gold-container tabular-nums">92%</p>
            <p className="font-body text-body-sm text-on-primary-container">Placement Rate</p>
          </div>
          <div>
            <p className="font-headline text-headline-sm text-gold-container tabular-nums">150+</p>
            <p className="font-body text-body-sm text-on-primary-container">Hiring Partners</p>
          </div>
        </div>
      </section>

      {/* Right Glassmorphic Auth Card */}
      <section className="lg:col-span-6 bg-surface-container-low flex items-center justify-center p-8 lg:p-12 relative overflow-hidden">
        <div className="w-full max-w-md bg-surface-container-lowest/90 backdrop-blur-md rounded-2xl border border-outline-variant/40 p-8 shadow-sm flex flex-col gap-6 relative z-10">
          <header className="flex flex-col items-center text-center gap-2">
            <ResilientImage
              src={BRAND_ASSETS.logoUrl}
              alt="GradLink emblem"
              fallbackLabel="GradLink"
              variant="emblem"
              className="w-14 h-14 rounded-xl object-cover border border-outline-variant/40 shadow-sm"
              fallbackClassName="w-14 h-14 rounded-xl border border-outline-variant/40 shadow-sm"
            />
            <h2 className="font-headline text-headline-md text-on-surface">
              {mode === 'signup' ? 'Join GradLink' : mode === 'forgot' ? 'Reset Password' : 'GradLink'}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              {mode === 'forgot'
                ? 'Enter your Kingsley University email to receive a reset link'
                : 'Connect • Track • Thrive'}
            </p>
          </header>

          {mode !== 'forgot' && (
            <div role="tablist" aria-label="Portal role" className="grid grid-cols-3 p-1 rounded-lg bg-surface-container border border-outline-variant/40 gap-1">
              {(['student', 'alumni', 'officer'] as UserRole[]).map((tabRole) => {
                const selected = role === tabRole;
                const label = tabRole === 'student' ? 'Student' : tabRole === 'alumni' ? 'Alumni' : 'Officer';
                return (
                  <button
                    key={tabRole}
                    type="button"
                    role="tab"
                    id={`role-${tabRole}`}
                    aria-selected={selected}
                    onClick={() => handleRoleChange(tabRole)}
                    className={`px-3 py-2 rounded-md font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-surface-container-lowest text-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          {errorMsg && (
            <div role="alert" className="rounded-lg bg-error-container text-on-error-container px-4 py-2.5 text-body-sm font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">error</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div role="status" className="rounded-lg bg-success-container text-on-success-container px-4 py-2.5 text-body-sm font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">check_circle</span>
              <span>{infoMsg}</span>
            </div>
          )}

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Full Name</span>
                  <div className="relative flex items-center">
                    <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-outline absolute left-3.5 pointer-events-none">
                      person
                    </span>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant pl-11 pr-4 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-150"
                    />
                  </div>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Department</span>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-150"
                  >
                    <option value="Computer Science & Engineering">Computer Science &amp; Engineering</option>
                    <option value="Electronics & Communication">Electronics &amp; Communication</option>
                    <option value="Data Science & Analytics">Data Science &amp; Analytics</option>
                    <option value="MBA & Business Strategy">MBA &amp; Business Strategy</option>
                    <option value="Mechanical & Industrial">Mechanical &amp; Industrial</option>
                  </select>
                </label>
              </>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Email Address</span>
              <div className="relative flex items-center">
                <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-outline absolute left-3.5 pointer-events-none">
                  mail
                </span>
                <input
                  id="email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={ROLE_EMAILS[role]}
                  inputMode="email"
                  className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant pl-11 pr-4 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-150"
                />
              </div>
            </label>

            {mode !== 'forgot' && (
              <label className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface">Password</span>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('forgot');
                        setErrorMsg('');
                        setInfoMsg('');
                      }}
                      className="font-label text-label-sm text-primary hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative flex items-center">
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-outline absolute left-3.5 pointer-events-none">
                    lock
                  </span>
                  <input
                    id="password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    placeholder="Enter your password"
                    className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant pl-11 pr-11 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-150"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 text-outline hover:text-on-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </label>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm hover:bg-primary-container active:scale-[0.98] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap"
            >
              <span>
                {mode === 'signup' ? 'Create Account' : mode === 'forgot' ? 'Send Reset Link' : 'Log In'}
              </span>
            </button>
          </form>

          {mode !== 'forgot' && (
            <>
              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-outline-variant/60"></div>
                <span className="px-3 font-label text-label-sm text-on-surface-variant uppercase">
                  or continue with
                </span>
                <div className="flex-grow border-t border-outline-variant/60"></div>
              </div>

              <button
                type="button"
                onClick={handleSsoSignIn}
                disabled={ssoPending}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-lavender-container text-on-lavender-container font-label text-label-lg border border-outline-variant/60 hover:bg-secondary-container active:scale-[0.98] transition-colors duration-150 cursor-pointer whitespace-nowrap disabled:opacity-70"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">school</span>
                <span>{ssoPending ? 'Verifying Kingsley ID...' : 'Kingsley University SSO'}</span>
              </button>
            </>
          )}

          <p className="font-body text-body-sm text-center text-on-surface-variant">
            {mode === 'login' ? (
              <>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setErrorMsg('');
                    setInfoMsg('');
                  }}
                  className="text-primary font-semibold hover:underline cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have a Kingsley account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                    setInfoMsg('');
                  }}
                  className="text-primary font-semibold hover:underline cursor-pointer"
                >
                  Back to Log In
                </button>
              </>
            )}
          </p>
        </div>
      </section>
    </main>
  );
};
