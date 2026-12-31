import { useState } from 'react'
import { Activity, BookOpen, CalendarCheck, ChevronDown, GraduationCap, LayoutDashboard, LogIn, Menu, Settings, ShieldCheck, Users, WalletCards, X } from 'lucide-react'

const labels = {
  bn: { overview: 'ড্যাশবোর্ড', students: 'শিক্ষার্থী', staff: 'শিক্ষক ও কর্মচারী', attendance: 'উপস্থিতি', academics: 'একাডেমিক', finance: 'হিসাব ও ফি', settings: 'সেটিংস', welcome: 'স্কুল পরিচালনা এখন আরও সহজ', subtitle: 'শিক্ষার্থী, শিক্ষক, উপস্থিতি, একাডেমিক ও আর্থিক কার্যক্রম—এক জায়গায়।', status: 'সিস্টেম প্রস্তুতির পর্যায়', modules: 'মূল মডিউল', activity: 'সিস্টেম কার্যক্রম', empty: 'প্রথম স্কুল ও অ্যাডমিন অ্যাকাউন্ট তৈরি হলে এখানে তথ্য দেখা যাবে।', login: 'লগইন', choose: 'ভাষা নির্বাচন' },
  en: { overview: 'Dashboard', students: 'Students', staff: 'Teachers & Staff', attendance: 'Attendance', academics: 'Academics', finance: 'Fees & Finance', settings: 'Settings', welcome: 'School operations, made simpler', subtitle: 'Students, staff, attendance, academics and finance in one secure workspace.', status: 'Foundation stage', modules: 'Core modules', activity: 'System activity', empty: 'Activity will appear here after the first school and administrator account are configured.', login: 'Sign in', choose: 'Choose language' },
}

export default function App() {
  const [language, setLanguage] = useState<'bn' | 'en'>('bn')
  const [menuOpen, setMenuOpen] = useState(false)
  const t = labels[language]
  const nav = [
    { label: t.overview, icon: LayoutDashboard },
    { label: t.students, icon: GraduationCap },
    { label: t.staff, icon: Users },
    { label: t.attendance, icon: CalendarCheck },
    { label: t.academics, icon: BookOpen },
    { label: t.finance, icon: WalletCards },
    { label: t.settings, icon: Settings },
  ]
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><GraduationCap size={23} /></div><div><strong>ESBD School ERP</strong><small>by ESolutionBD</small></div><button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={20} /></button></div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="school-switch"><span className="school-avatar">S</span><span><b>School workspace</b><small>Tenant not selected</small></span><ChevronDown size={16} /></div>
        <nav>{nav.map((item, index) => { const Icon = item.icon; return <button className={index === 0 ? 'nav-item active' : 'nav-item'} key={item.label}><Icon size={18} /><span>{item.label}</span></button> })}</nav>
        <div className="sidebar-bottom"><div className="secure-note"><ShieldCheck size={17} /><span>Secure school workspace</span></div><div className="profile"><div className="profile-avatar">A</div><div><b>Administrator</b><small>Preview account</small></div><ChevronDown size={16} /></div></div>
      </aside>
      {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}
      <main className="main-area">
        <header className="topbar"><button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button><div className="breadcrumb">ESBD School ERP <span>/</span> {t.overview}</div><div className="top-actions"><span className="status-dot" /> <span className="top-status">Preview environment</span><label className="language-select">{t.choose}<select value={language} onChange={e => setLanguage(e.target.value as 'bn' | 'en')}><option value="bn">বাংলা</option><option value="en">English</option></select></label><button className="login-button"><LogIn size={16} />{t.login}</button></div></header>
        <section className="page-content">
          <div className="hero"><div><div className="eyebrow"><span /> ESOLUTIONBD · SCHOOL MANAGEMENT</div><h1>{t.welcome}</h1><p>{t.subtitle}</p></div><div className="hero-symbol"><GraduationCap size={56} strokeWidth={1.2} /></div></div>
          <div className="section-heading"><div><h2>{t.modules}</h2><p>One platform, connected school workflows</p></div><span className="stage-pill"><Activity size={14} /> {t.status}</span></div>
          <div className="module-grid">{nav.slice(1, 6).map((item, i) => { const Icon = item.icon; const descriptions = language === 'bn' ? ['ভর্তি, প্রোফাইল, অভিভাবক ও পরিচয়পত্র', 'শিক্ষক, কর্মচারী ও দায়িত্ব ব্যবস্থাপনা', 'QR স্ক্যান, বায়োমেট্রিক ও অফলাইন সিঙ্ক', 'শ্রেণি, বিভাগ, পরীক্ষা ও ফলাফল', 'ফি আদায়, বকেয়া ও রসিদ'] : ['Admissions, profiles, guardians and ID cards', 'Teacher, staff and designation management', 'QR scan, biometrics and offline sync', 'Classes, sections, exams and results', 'Fee collection, dues and receipts']; return <article className="module-card" key={item.label}><div className={`module-icon tone-${i}`}><Icon size={21} /></div><h3>{item.label}</h3><p>{descriptions[i]}</p><span className="module-arrow">→</span></article> })}</div>
          <div className="bottom-grid"><section className="panel"><div className="panel-title"><div><h3>{t.activity}</h3><p>Live events will be shown here</p></div><Activity size={19} /></div><div className="empty-state"><div className="empty-icon"><Activity size={22} /></div><p>{t.empty}</p></div></section><section className="panel system-panel"><div className="panel-title"><div><h3>Platform overview</h3><p>Foundation services</p></div><ShieldCheck size={19} /></div><div className="service-row"><span>API foundation</span><b className="service-pending">In progress</b></div><div className="service-row"><span>Tenant isolation</span><b className="service-pending">Foundation</b></div><div className="service-row"><span>Attendance sync</span><b className="service-pending">Planned</b></div><div className="service-row"><span>Deployment</span><b className="service-pending">Not configured</b></div></section></div>
          <footer>© {new Date().getFullYear()} ESolutionBD · ESBD School ERP <span>Secure · Multi-school · Bilingual</span></footer>
        </section>
      </main>
    </div>
  )
}
