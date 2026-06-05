'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { useAppState } from '@/state/AppState';
import type { Locale, Region, Screen, Vehicle } from '@/types';

const logoPath = '/logo-technotest.jpg';

const copy = {
  he: {
    appName: 'Techno Test Garage',
    home: 'דף הבית',
    welcomeTitle: 'ברוכים הבאים לניהול הרכבים המשפחתי של Techno Test',
    welcomeText: 'נהלו עד 5 רכבים, הוצאות, טסטים, מסמכים, טיפולים ותקלות במקום אחד.',
    chooseRegion: 'באיזה מדינה אתה עושה שימוש באפליקציה?',
    usa: 'ארה״ב',
    israel: 'ישראל',
    other: 'אחר',
    chooseLanguage: 'באיזו שפה תרצה להשתמש?',
    hebrew: 'עברית',
    english: 'English',
    demo: 'דמו קצר',
    start: 'התחל עכשיו',
    demoTitle: 'דמו קצר',
    demoIntro: 'כך האפליקציה תעזור לך לשלוט בכל מה שקשור לרכב.',
    demo1: 'כאן תראה את כל הרכבים של המשפחה ואת סטטוס הטיפול בכל רכב.',
    demo2: 'כאן מנהלים מסמכים, ביטוחים, רישוי, חשבוניות ותאריכי תפוגה.',
    demo3: 'כאן עוקבים אחרי הוצאות, דלק, טיפולים ותיקונים.',
    demo4: 'בישראל בלבד ניתן לנהל תורים לטסט ולשירותים עתידיים.',
    finishDemo: 'סיים דמו והקם משתמש חדש',
    dashboard: 'בית',
    vehicles: 'הרכבים שלי',
    ledger: 'הוצאות',
    docs: 'מסמכים',
    appointments: 'תורים',
    profile: 'הפרופיל שלי',
    settings: 'הגדרות',
    activeVehicles: 'רכבים פעילים',
    upcomingAppointments: 'תורים קרובים',
    documents: 'מסמכים',
    spend: 'הוצאות החודש',
    addVehicle: 'הוסף רכב',
    noVehiclesTitle: 'עוד לא הוספת רכבים',
    noVehiclesText: 'התחל בהוספת הרכב הראשון שלך. לאחר מכן תוכל להוסיף הוצאות, מסמכים ותזכורות.',
    vehicleName: 'שם הרכב',
    make: 'יצרן',
    model: 'דגם',
    year: 'שנה',
    plate: 'מספר רישוי',
    odometer: 'קילומטראז׳',
    nextTest: 'תאריך טסט הבא',
    insurance: 'תוקף ביטוח',
    saveVehicle: 'שמור רכב',
    ok: 'הכול תקין',
    soon: 'לטפל בקרוב',
    urgent: 'דחוף',
    quickActions: 'פעולות מהירות',
    uploadDocument: 'הוסף מסמך',
    addExpense: 'הוסף הוצאה',
    addService: 'הוסף טיפול',
    totalSpend: 'סה״כ הוצאות',
    emptyLedger: 'אין עדיין הוצאות.',
    emptyDocs: 'אין עדיין מסמכים.',
    israelOnly: 'מסך התורים זמין למשתמשים בישראל בלבד.',
    bookTest: 'הזמן תור לטסט',
    bookInspection: 'הזמן בדיקה לפני קנייה',
    bookService: 'הזמן שירות בסניף',
    profileSubtitle: 'פרטים אישיים, רכבים, תורים ומסמכים',
    name: 'שם פרטי',
    familyName: 'שם משפחה',
    phone: 'טלפון',
    save: 'שמור',
    reset: 'איפוס אפליקציה',
    region: 'מיקום פעילות',
    language: 'שפה',
    usaNote: 'בחירת ארה״ב אינה מחייבת אנגלית. השפה נבחרת בנפרד.',
    back: 'חזור',
    menu: 'תפריט',
  },
  en: {
    appName: 'Techno Test Garage',
    home: 'Home',
    welcomeTitle: 'Welcome to Techno Test Family Garage',
    welcomeText: 'Manage up to 5 vehicles, expenses, inspections, documents, service records, and issues in one place.',
    chooseRegion: 'Where will you use the app?',
    usa: 'USA',
    israel: 'Israel',
    other: 'Other',
    chooseLanguage: 'Which language do you prefer?',
    hebrew: 'עברית',
    english: 'English',
    demo: 'Short demo',
    start: 'Start now',
    demoTitle: 'Short demo',
    demoIntro: 'A quick walkthrough of how the app helps you manage your vehicles.',
    demo1: 'Here you see all family vehicles and each vehicle status.',
    demo2: 'Here you manage documents, insurance, registration, invoices, and expiry dates.',
    demo3: 'Here you track expenses, fuel, service, and repairs.',
    demo4: 'Appointments are available only for Israel users.',
    finishDemo: 'Finish demo and create my garage',
    dashboard: 'Home',
    vehicles: 'My vehicles',
    ledger: 'Expenses',
    docs: 'Documents',
    appointments: 'Appointments',
    profile: 'My profile',
    settings: 'Settings',
    activeVehicles: 'Active vehicles',
    upcomingAppointments: 'Upcoming appointments',
    documents: 'Documents',
    spend: 'Monthly spend',
    addVehicle: 'Add vehicle',
    noVehiclesTitle: 'No vehicles yet',
    noVehiclesText: 'Start by adding your first vehicle. Then you can add expenses, documents, and reminders.',
    vehicleName: 'Vehicle name',
    make: 'Make',
    model: 'Model',
    year: 'Year',
    plate: 'Plate',
    odometer: 'Odometer',
    nextTest: 'Next inspection date',
    insurance: 'Insurance expiry',
    saveVehicle: 'Save vehicle',
    ok: 'All good',
    soon: 'Due soon',
    urgent: 'Urgent',
    quickActions: 'Quick actions',
    uploadDocument: 'Add document',
    addExpense: 'Add expense',
    addService: 'Add service',
    totalSpend: 'Total spend',
    emptyLedger: 'No expenses yet.',
    emptyDocs: 'No documents yet.',
    israelOnly: 'Appointments are available only for users in Israel.',
    bookTest: 'Book annual test',
    bookInspection: 'Book pre-purchase inspection',
    bookService: 'Book branch service',
    profileSubtitle: 'Personal details, vehicles, appointments, and documents',
    name: 'First name',
    familyName: 'Family name',
    phone: 'Phone',
    save: 'Save',
    reset: 'Reset app',
    region: 'Operating location',
    language: 'Language',
    usaNote: 'Choosing USA does not force English. Language is separate.',
    back: 'Back',
    menu: 'Menu',
  },
} as const;

function cx(...items: Array<string | false | null | undefined>) {
  return items.filter(Boolean).join(' ');
}

function isRtl(locale: Locale) {
  return locale === 'he';
}

function statusLabel(status: Vehicle['status'], t: Record<string, string>) {
  if (status === 'urgent') return t.urgent;
  if (status === 'soon') return t.soon;
  return t.ok;
}

function Shell({ children }: { children: ReactNode }) {
  const { state, navigate } = useAppState();
  const t = copy[state.data.profile.locale];
  const navItems: Array<{ screen: Screen; label: string; icon: string; israelOnly?: boolean }> = [
    { screen: 'dashboard', label: t.dashboard, icon: '⌂' },
    { screen: 'vehicles', label: t.vehicles, icon: '🚗' },
    { screen: 'ledger', label: t.ledger, icon: '💳' },
    { screen: 'documents', label: t.docs, icon: '📄' },
    { screen: 'appointments', label: t.appointments, icon: '📅', israelOnly: true },
    { screen: 'profile', label: t.profile, icon: '👤' },
  ];
  const nav = navItems.filter((item) => !item.israelOnly || state.data.profile.region === 'israel');

  return (
    <div className={cx('app-root', isRtl(state.data.profile.locale) && 'rtl')} dir={isRtl(state.data.profile.locale) ? 'rtl' : 'ltr'}>
      <main className="phone-frame">
        <header className="topbar">
          <button className="round-btn" aria-label={t.menu}>☰</button>
          <button className="logo-button" onClick={() => navigate('dashboard')} aria-label={t.home}>
            <img src={logoPath} alt="Techno Test" />
          </button>
          <button className="round-btn" onClick={() => navigate('profile')} aria-label={t.profile}>🔔</button>
        </header>
        {children}
        <nav className="bottom-nav">
          {nav.map((item) => (
            <button key={item.screen} className={cx('nav-item', state.screen === item.screen && 'active')} onClick={() => navigate(item.screen)}>
              <span>{item.icon}</span>
              <small>{item.label}</small>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
}

function WelcomeScreen() {
  const { state, setRegion, setLocale, startDemo, startEmpty } = useAppState();
  const t = copy[state.data.profile.locale];
  const regionOptions: Array<{ value: Region; label: string }> = [
    { value: 'usa', label: t.usa },
    { value: 'israel', label: t.israel },
    { value: 'other', label: t.other },
  ];

  return (
    <div className={cx('app-root auth-root', isRtl(state.data.profile.locale) && 'rtl')} dir={isRtl(state.data.profile.locale) ? 'rtl' : 'ltr'}>
      <section className="welcome-card">
        <img className="welcome-logo" src={logoPath} alt="Techno Test" />
        <h1>{t.welcomeTitle}</h1>
        <p>{t.welcomeText}</p>
        <div className="question-block">
          <h2>{t.chooseRegion}</h2>
          <div className="option-grid three">
            {regionOptions.map((option) => (
              <button key={option.value} className={cx('option-card', state.data.profile.region === option.value && 'selected')} onClick={() => setRegion(option.value)}>
                {option.label}
              </button>
            ))}
          </div>
          <p className="microcopy">{t.usaNote}</p>
        </div>
        <div className="question-block">
          <h2>{t.chooseLanguage}</h2>
          <div className="option-grid two">
            <button className={cx('option-card', state.data.profile.locale === 'he' && 'selected')} onClick={() => setLocale('he')}>{t.hebrew}</button>
            <button className={cx('option-card', state.data.profile.locale === 'en' && 'selected')} onClick={() => setLocale('en')}>{t.english}</button>
          </div>
        </div>
        <div className="cta-row">
          <button className="secondary-btn" onClick={startDemo}>{t.demo}</button>
          <button className="primary-btn" onClick={startEmpty}>{t.start}</button>
        </div>
      </section>
    </div>
  );
}

function DemoScreen() {
  const { state, navigate, startEmpty } = useAppState();
  const [step, setStep] = useState(0);
  const t = copy[state.data.profile.locale];
  const steps = [
    { title: t.vehicles, text: t.demo1, target: 'vehicles' as Screen },
    { title: t.docs, text: t.demo2, target: 'documents' as Screen },
    { title: t.ledger, text: t.demo3, target: 'ledger' as Screen },
    { title: t.appointments, text: t.demo4, target: 'appointments' as Screen },
  ];
  const current = steps[step];

  return (
    <Shell>
      <div className="content-page">
        <section className="hero-card demo-hero">
          <h1>{t.demoTitle}</h1>
          <p>{t.demoIntro}</p>
          <div className="demo-step">
            <strong>{current.title}</strong>
            <p>{current.text}</p>
          </div>
          <div className="cta-row">
            <button className="secondary-btn" onClick={() => navigate(current.target)}>{current.title}</button>
            {step < steps.length - 1 ? (
              <button className="primary-btn" onClick={() => setStep(step + 1)}>{state.data.profile.locale === 'he' ? 'הבא' : 'Next'}</button>
            ) : (
              <button className="primary-btn" onClick={startEmpty}>{t.finishDemo}</button>
            )}
          </div>
        </section>
        <DashboardContent />
      </div>
    </Shell>
  );
}

function DashboardContent() {
  const { state, navigate } = useAppState();
  const t = copy[state.data.profile.locale];
  const totalSpend = state.data.ledger.reduce((sum, item) => sum + item.amount, 0);
  return (
    <>
      <section className="profile-summary card">
        <div className="avatar">{state.data.profile.name ? state.data.profile.name.charAt(0) : 'T'}</div>
        <h1>{state.data.profile.name || (state.data.profile.locale === 'he' ? 'הפרופיל שלי' : 'My profile')}</h1>
        <p>{state.data.profile.region === 'israel' ? t.israel : t.usa}</p>
      </section>
      <section className="stats-card card">
        <div><strong>{state.data.vehicles.length}</strong><span>{t.activeVehicles}</span></div>
        <div><strong>{state.data.profile.region === 'israel' ? 2 : 0}</strong><span>{t.upcomingAppointments}</span></div>
        <div><strong>{state.data.documents.length}</strong><span>{t.documents}</span></div>
        <div><strong>${totalSpend.toLocaleString()}</strong><span>{t.spend}</span></div>
      </section>
      <section className="quick-card card">
        <h2>{t.quickActions}</h2>
        <div className="quick-grid">
          <button onClick={() => navigate('addVehicle')}>🚗<span>{t.addVehicle}</span></button>
          <button onClick={() => navigate('documents')}>📄<span>{t.uploadDocument}</span></button>
          <button onClick={() => navigate('ledger')}>💳<span>{t.addExpense}</span></button>
          {state.data.profile.region === 'israel' && <button onClick={() => navigate('appointments')}>📅<span>{t.appointments}</span></button>}
        </div>
      </section>
    </>
  );
}

function DashboardScreen() {
  return <Shell><div className="content-page"><DashboardContent /></div></Shell>;
}

function VehiclesScreen() {
  const { state, navigate, selectVehicle } = useAppState();
  const t = copy[state.data.profile.locale];
  return (
    <Shell>
      <div className="content-page">
        <div className="page-head"><h1>{t.vehicles}</h1><button className="text-btn" onClick={() => navigate('addVehicle')}>+ {t.addVehicle}</button></div>
        {state.data.vehicles.length === 0 ? (
          <section className="empty-state card"><h2>{t.noVehiclesTitle}</h2><p>{t.noVehiclesText}</p><button className="primary-btn" onClick={() => navigate('addVehicle')}>{t.addVehicle}</button></section>
        ) : (
          <div className="vehicle-list">
            {state.data.vehicles.map((vehicle) => (
              <button key={vehicle.id} className={cx('vehicle-card card', vehicle.status)} onClick={() => selectVehicle(vehicle.id)}>
                <div className="vehicle-icon">🚗</div>
                <div><span className={cx('pill', vehicle.status)}>{statusLabel(vehicle.status, t)}</span><h2>{vehicle.nickname}</h2><p>{vehicle.plate} · {vehicle.year} · {Number(vehicle.odometer || 0).toLocaleString()} {state.data.profile.region === 'usa' ? 'mi' : 'ק״מ'}</p></div>
              </button>
            ))}
          </div>
        )}
      </div>
    </Shell>
  );
}

function AddVehicleScreen() {
  const { state, addVehicle } = useAppState();
  const t = copy[state.data.profile.locale];
  const [form, setForm] = useState({ nickname: '', make: '', model: '', year: '', plate: '', odometer: '', nextTestDate: '', insuranceDate: '' });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  return (
    <Shell>
      <div className="content-page">
        <section className="card form-card">
          <h1>{t.addVehicle}</h1>
          <label>{t.vehicleName}<input value={form.nickname} onChange={(e) => update('nickname', e.target.value)} placeholder={state.data.profile.locale === 'he' ? 'הרכב של גיא' : 'Guy vehicle'} /></label>
          <div className="form-grid"><label>{t.make}<input value={form.make} onChange={(e) => update('make', e.target.value)} /></label><label>{t.model}<input value={form.model} onChange={(e) => update('model', e.target.value)} /></label></div>
          <div className="form-grid"><label>{t.year}<input value={form.year} onChange={(e) => update('year', e.target.value)} /></label><label>{t.plate}<input value={form.plate} onChange={(e) => update('plate', e.target.value)} /></label></div>
          <label>{t.odometer}<input value={form.odometer} onChange={(e) => update('odometer', e.target.value)} /></label>
          <div className="form-grid"><label>{t.nextTest}<input type="date" value={form.nextTestDate} onChange={(e) => update('nextTestDate', e.target.value)} /></label><label>{t.insurance}<input type="date" value={form.insuranceDate} onChange={(e) => update('insuranceDate', e.target.value)} /></label></div>
          <button className="primary-btn" onClick={() => addVehicle(form)} disabled={!form.nickname || state.data.vehicles.length >= 5}>{t.saveVehicle}</button>
        </section>
      </div>
    </Shell>
  );
}

function VehicleDetailScreen() {
  const { state, navigate } = useAppState();
  const t = copy[state.data.profile.locale];
  const vehicle = state.data.vehicles.find((item) => item.id === state.selectedVehicleId) ?? state.data.vehicles[0];
  if (!vehicle) return <VehiclesScreen />;
  return (
    <Shell>
      <div className="content-page">
        <button className="text-btn" onClick={() => navigate('vehicles')}>‹ {t.back}</button>
        <section className="card vehicle-detail"><div className="big-icon">🚗</div><span className={cx('pill', vehicle.status)}>{statusLabel(vehicle.status, t)}</span><h1>{vehicle.nickname}</h1><p>{vehicle.make} {vehicle.model} · {vehicle.year}</p><p>{vehicle.plate} · {Number(vehicle.odometer || 0).toLocaleString()} {state.data.profile.region === 'usa' ? 'mi' : 'ק״מ'}</p></section>
        <section className="quick-card card"><h2>{t.quickActions}</h2><div className="quick-grid"><button onClick={() => navigate('documents')}>📄<span>{t.uploadDocument}</span></button><button onClick={() => navigate('ledger')}>💳<span>{t.addExpense}</span></button><button onClick={() => navigate('ledger')}>🛠️<span>{t.addService}</span></button></div></section>
      </div>
    </Shell>
  );
}

function LedgerScreen() {
  const { state } = useAppState();
  const t = copy[state.data.profile.locale];
  const total = state.data.ledger.reduce((sum, item) => sum + item.amount, 0);
  return <Shell><div className="content-page"><div className="page-head"><h1>{t.ledger}</h1><span className="pill ok">${total.toLocaleString()}</span></div>{state.data.ledger.length === 0 ? <section className="empty-state card"><p>{t.emptyLedger}</p></section> : state.data.ledger.map((item) => <div className="list-row card" key={item.id}><div><strong>{item.title}</strong><p>{item.date}</p></div><strong>${item.amount.toLocaleString()}</strong></div>)}</div></Shell>;
}

function DocumentsScreen() {
  const { state } = useAppState();
  const t = copy[state.data.profile.locale];
  return <Shell><div className="content-page"><div className="page-head"><h1>{t.docs}</h1><button className="text-btn">+ {t.uploadDocument}</button></div>{state.data.documents.length === 0 ? <section className="empty-state card"><p>{t.emptyDocs}</p></section> : state.data.documents.map((doc) => <div className="list-row card" key={doc.id}><div><strong>{doc.title}</strong><p>{doc.expiresAt ? `${t.insurance}: ${doc.expiresAt}` : ''}</p></div><span>📄</span></div>)}</div></Shell>;
}

function AppointmentsScreen() {
  const { state } = useAppState();
  const t = copy[state.data.profile.locale];
  return <Shell><div className="content-page"><h1>{t.appointments}</h1>{state.data.profile.region !== 'israel' ? <section className="empty-state card"><p>{t.israelOnly}</p></section> : <section className="quick-card card"><div className="quick-grid vertical"><button>📅<span>{t.bookTest}</span></button><button>🔎<span>{t.bookInspection}</span></button><button>🏢<span>{t.bookService}</span></button></div></section>}</div></Shell>;
}

function ProfileScreen() {
  const { state, updateProfile } = useAppState();
  const t = copy[state.data.profile.locale];
  return <Shell><div className="content-page"><section className="card profile-card"><div className="avatar large">{state.data.profile.name ? state.data.profile.name.charAt(0) : '👤'}</div><h1>{t.profile}</h1><p>{t.profileSubtitle}</p><label>{t.name}<input value={state.data.profile.name} onChange={(e) => updateProfile({ name: e.target.value })} /></label><label>{t.familyName}<input value={state.data.profile.familyName} onChange={(e) => updateProfile({ familyName: e.target.value })} /></label><label>{t.phone}<input value={state.data.profile.phone} onChange={(e) => updateProfile({ phone: e.target.value })} /></label><button className="primary-btn">{t.save}</button></section></div></Shell>;
}

function SettingsScreen() {
  const { state, setRegion, setLocale, resetApp } = useAppState();
  const t = copy[state.data.profile.locale];
  return <Shell><div className="content-page"><section className="card form-card"><h1>{t.settings}</h1><label>{t.region}<select value={state.data.profile.region} onChange={(e) => setRegion(e.target.value as Region)}><option value="usa">{t.usa}</option><option value="israel">{t.israel}</option><option value="other">{t.other}</option></select></label><label>{t.language}<select value={state.data.profile.locale} onChange={(e) => setLocale(e.target.value as Locale)}><option value="he">עברית</option><option value="en">English</option></select></label><p className="microcopy">{t.usaNote}</p><button className="danger-btn" onClick={resetApp}>{t.reset}</button></section></div></Shell>;
}

export default function GarageApp() {
  const { state } = useAppState();
  if (state.screen === 'welcome') return <WelcomeScreen />;
  if (state.screen === 'demo') return <DemoScreen />;
  if (state.screen === 'vehicles') return <VehiclesScreen />;
  if (state.screen === 'addVehicle') return <AddVehicleScreen />;
  if (state.screen === 'vehicleDetail') return <VehicleDetailScreen />;
  if (state.screen === 'ledger') return <LedgerScreen />;
  if (state.screen === 'documents') return <DocumentsScreen />;
  if (state.screen === 'appointments') return <AppointmentsScreen />;
  if (state.screen === 'profile') return <ProfileScreen />;
  if (state.screen === 'settings') return <SettingsScreen />;
  return <DashboardScreen />;
}
