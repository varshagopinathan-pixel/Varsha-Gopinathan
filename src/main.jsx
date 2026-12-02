import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowLeft, ArrowRight, Award, BookOpen, Check, ChevronRight,
  Globe2, Heart, Layers3, Menu, MessageCircle, Monitor, Pause, Play,
  Quote, Sparkles, Users, X
} from "lucide-react";
import "./styles.css";

const chapters = [
  {
    id: "highlights", number: "01", eyebrow: "THE HIGHLIGHTS", title: "What we made possible",
    description: "The outcomes, milestones and stories that shaped our year.",
    icon: Award, metric: "A year of impact", metricCaption: "Add the approved headline achievement or portfolio metric here.",
    storyTitle: "The difference behind the numbers",
    story: "A strong year is more than a list of outputs. It is the difference our work helped make, the people it reached and the questions it helped answer.",
    contribution: "Editorial contribution", contributionText: "Add how the editorial team helped shape, clarify and communicate this work.",
    proof: "Add approved report links, published stories, campaign examples or project snapshots."
  },
  {
    id: "work", number: "02", eyebrow: "THE WORK", title: "What we created",
    description: "The reports, stories, campaigns and content that took ideas into the world.",
    icon: BookOpen, metric: "The work, in view", metricCaption: "Add approved content totals and publishing milestones.",
    storyTitle: "From brief to published work",
    story: "Every published piece moves through questions, research, drafts, review and refinement. Use this chapter to show the range of work and the thinking behind it.",
    contribution: "Across the content journey", contributionText: "Show how commissioning, editing, quality checks and coordination helped teams deliver clear and useful content.",
    proof: "Add selected reports, blogs, op-eds, explainers, web pages and campaign assets."
  },
  {
    id: "craft", number: "03", eyebrow: "THE CRAFT", title: "Quality and improvement",
    description: "The standards, systems and small decisions that strengthened our craft.",
    icon: Layers3, metric: "Better by design", metricCaption: "Add quality indicators, process improvements or workflow milestones.",
    storyTitle: "The work behind the work",
    story: "Quality often lives in details that readers never see. This chapter makes that work visible, from editorial judgement to stronger processes and more consistent standards.",
    contribution: "The editorial craft", contributionText: "Add examples of quality control, style guidance, accessibility, process documentation and workflow improvements.",
    proof: "Add before-and-after examples, style guide extracts, checklists and approved quality snapshots."
  },
  {
    id: "world", number: "04", eyebrow: "ACROSS THE WORLD", title: "Global collaboration",
    description: "The colleagues, contexts and conversations that connected our work.",
    icon: Globe2, metric: "One team, many contexts", metricCaption: "Add approved geographies, offices or collaboration milestones.",
    storyTitle: "Work across borders",
    story: "Our work connects people across offices, time zones and contexts. Use this chapter to celebrate the collaboration that made the work stronger.",
    contribution: "Connecting the story", contributionText: "Show how editorial colleagues worked with teams across regions to shape context, maintain consistency and reach audiences.",
    proof: "Add approved regional examples, team collaborations and translated or locally adapted content."
  },
  {
    id: "moments", number: "05", eyebrow: "THE MOMENTS", title: "What we will remember",
    description: "Proud moments, lessons, surprises and the people who made the year memorable.",
    icon: Heart, metric: "The moments that stay", metricCaption: "Invite the team to add their own memories below.",
    storyTitle: "A year told by the people in it",
    story: "The work tells one part of the story. The people who made it happen remember the breakthroughs, the unexpected turns and the moments that brought the team together.",
    contribution: "Your moment belongs here", contributionText: "Share a proud moment, a lesson, a team memory or a shout-out. This prototype saves entries only in this browser.",
    proof: "Use the contribution wall to add a moment."
  },
  {
    id: "people", number: "06", eyebrow: "AND FINALLY", title: "The people behind the work",
    description: "A credits-style thank you to the people who made it possible.",
    icon: Users, metric: "It took all of us", metricCaption: "Add approved names, roles, locations and photographs before launch.",
    storyTitle: "The names behind the work",
    story: "Every brief, edit, conversation and final check had a person behind it. This closing chapter recognises the people whose care and judgement shaped the year.",
    contribution: "With thanks", contributionText: "Replace this placeholder with the approved team credits and acknowledgements.",
    proof: "Add approved team portraits, names, roles and locations."
  }
];


const labels = {
  id: {"Home":"Beranda","Contribution wall":"Dinding kontribusi","Team credits":"Kredit tim","Phone preview":"Pratinjau ponsel","Desktop view":"Tampilan desktop","A YEAR IN REVIEW":"KILASAN SETAHUN","Explore the year":"Jelajahi perjalanan tahun ini","Six chapters · One shared story":"Enam bab · Satu cerita bersama","SCROLL TO EXPLORE":"GULIR UNTUK MENJELAJAHI","THE STORY OF OUR YEAR":"CERITA TAHUN KAMI","EXPLORE THE EXPERIENCE":"JELAJAHI PENGALAMAN","Six chapters.":"Enam bab.","One team story.":"Satu cerita tim.","Open chapter":"Buka bab","THE PEOPLE MAKE THE STORY":"ORANG-ORANG YANG MEMBENTUK CERITA","Every piece of work":"Setiap karya","has a story behind it.":"memiliki cerita di baliknya.","Meet the team":"Temui tim","All chapters":"Semua bab","Present this chapter":"Presentasikan bab ini","THE HEADLINE":"POIN UTAMA","THE STORY":"CERITA","MAKE IT REAL":"WUJUDKAN","Previous":"Sebelumnya","Next chapter":"Bab berikutnya","ADD YOUR VOICE":"Sampaikan suara Anda","Leave a moment.":"Bagikan momen.","Make it part of the story.":"Jadikan bagian dari cerita.","Your name":"Nama Anda","Moment type":"Jenis momen","Your moment":"Momen Anda","Add to the wall":"Tambahkan ke dinding","Exit presentation":"Keluar dari presentasi"},
  fr: {"Home":"Accueil","Contribution wall":"Mur des contributions","Team credits":"Remerciements à l’équipe","Phone preview":"Aperçu mobile","Desktop view":"Vue ordinateur","A YEAR IN REVIEW":"RÉTROSPECTIVE DE L’ANNÉE","Explore the year":"Explorer l’année","Six chapters · One shared story":"Six chapitres · Une histoire commune","SCROLL TO EXPLORE":"FAITES DÉFILER POUR EXPLORER","THE STORY OF OUR YEAR":"L’HISTOIRE DE NOTRE ANNÉE","EXPLORE THE EXPERIENCE":"EXPLORER L’EXPÉRIENCE","Six chapters.":"Six chapitres.","One team story.":"Une histoire d’équipe.","Open chapter":"Ouvrir le chapitre","THE PEOPLE MAKE THE STORY":"LES PERSONNES FONT L’HISTOIRE","Every piece of work":"Chaque réalisation","has a story behind it.":"a une histoire à raconter.","Meet the team":"Rencontrer l’équipe","All chapters":"Tous les chapitres","Present this chapter":"Présenter ce chapitre","THE HEADLINE":"À RETENIR","THE STORY":"L’HISTOIRE","MAKE IT REAL":"EN PRATIQUE","Previous":"Précédent","Next chapter":"Chapitre suivant","ADD YOUR VOICE":"PRENEZ LA PAROLE","Leave a moment.":"Partagez un moment.","Make it part of the story.":"Faites-en partie de l’histoire.","Your name":"Votre nom","Moment type":"Type de contribution","Your moment":"Votre contribution","Add to the wall":"Ajouter au mur","Exit presentation":"Quitter la présentation"}
};

const momentsSeed = [
  { name: "Editorial team", type: "Proud moment", message: "Add a shared team moment here when the group has approved it." }
];

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem("editorial-language") || "en");
  const t = (value) => labels[language]?.[value] || value;
  useEffect(() => { localStorage.setItem("editorial-language", language); document.documentElement.lang = language; }, [language]);
  const [activeChapter, setActiveChapter] = useState(null);
  const [presentation, setPresentation] = useState(false);
  const [mobileView, setMobileView] = useState(false);
  const [mode, setMode] = useState("follow");
  const [name, setName] = useState("");
  const [kind, setKind] = useState("Proud moment");
  const [message, setMessage] = useState("");
  const [moments, setMoments] = useState(() => {
    try { return JSON.parse(localStorage.getItem("editorial-moments") || "[]"); }
    catch { return []; }
  });
  const [menuOpen, setMenuOpen] = useState(false);

  const index = activeChapter ? chapters.findIndex(c => c.id === activeChapter) : 0;
  const current = activeChapter ? chapters[index] : chapters[0];

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setPresentation(false);
      if (presentation && event.key === "ArrowRight") nextChapter();
      if (presentation && event.key === "ArrowLeft") prevChapter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [presentation, index]);

  useEffect(() => {
    localStorage.setItem("editorial-moments", JSON.stringify(moments));
  }, [moments]);

  function openChapter(id) {
    setActiveChapter(id);
    setPresentation(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function nextChapter() {
    const next = Math.min(index + 1, chapters.length - 1);
    setActiveChapter(chapters[next].id);
  }
  function prevChapter() {
    const prev = Math.max(index - 1, 0);
    setActiveChapter(chapters[prev].id);
  }
  function addMoment(event) {
    event.preventDefault();
    if (!message.trim()) return;
    const updated = [{ name: name.trim() || "Team member", type: kind, message: message.trim(), date: new Date().toISOString() }, ...moments];
    setMoments(updated);
    setMessage("");
  }

  if (presentation && activeChapter) {
    return <Presentation chapter={current} index={index} onNext={nextChapter} onPrev={prevChapter} onExit={() => setPresentation(false)} onSelect={openChapter} />;
  }

  return (
    <div className={mobileView ? "app preview-mobile" : "app"}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="topbar">
        <a className="brand" href="#" onClick={() => setActiveChapter(null)} aria-label="Home">
          <span className="brand-mark">M</span><span>GLOBAL EDITORIAL TEAM <small>ANNUAL EXPERIENCE</small></span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <button onClick={() => { setActiveChapter(null); setMenuOpen(false); }}>{t("Home")}</button>
          <button onClick={() => { openChapter("moments"); setMenuOpen(false); }}>{t("Contribution wall")}</button>
          <button onClick={() => { openChapter("people"); setMenuOpen(false); }}>{t("Team credits")}</button>
        </nav>
        <div className="top-actions">
          <label className="language-control"><span className="sr-only">Choose language</span><select aria-label="Choose language" value={language} onChange={e=>setLanguage(e.target.value)}><option value="en">English</option><option value="id">Bahasa Indonesia</option><option value="fr">Français</option></select></label>
          <button className="view-toggle" onClick={() => setMobileView(v => !v)}><Monitor size={16}/><span>{mobileView ? "Desktop view" : "Phone preview"}</span></button>
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(v => !v)} aria-label="Menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      {!activeChapter ? (
        <main id="main-content" tabIndex="-1">
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot"/> A YEAR IN REVIEW</div>
              <h1>One team.<br/><em>A world of work.</em></h1>
              <p className="hero-lede">A year of ideas, craft and collaboration — told by the people who made it happen.</p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => openChapter("highlights")}>{t("Explore the year")} <ArrowRight size={17}/></button>
                <span className="hero-note">{t("Six chapters · One shared story")}</span>
              </div>
            </div>
            <div className="hero-art" aria-label="Six chapters of one team story">
              <div className="hero-ring ring-one"/><div className="hero-ring ring-two"/>
              <div className="orbit-label label-work">THE WORK</div>
              <div className="orbit-label label-craft">THE CRAFT</div>
              <div className="orbit-label label-people">THE PEOPLE</div>
              <div className="hero-core"><span>ONE</span><strong>TEAM</strong><small>A WORLD OF WORK</small></div>
              <span className="orbit-dot dot-a"/><span className="orbit-dot dot-b"/><span className="orbit-dot dot-c"/>
            </div>
            <div className="hero-bottom"><span>01 — 06</span><span>{t("SCROLL TO EXPLORE")} <ArrowDown size={14}/></span></div>
          </section>

          <section className="intro section-wrap">
            <div className="section-kicker">{t("THE STORY OF OUR YEAR")}</div>
            <div className="intro-grid"><h2>Look at what we achieved.<br/><span>Look at what it took.</span></h2><p>And look at what we did together. This experience brings the work, the craft and the people into one place.</p></div>
          </section>

          <section className="chapters section-wrap">
            <div className="section-heading"><div><div className="section-kicker">{t("EXPLORE THE EXPERIENCE")}</div><h2>{t("Six chapters.")}<br/>{t("One team story.")}</h2></div><p>Move through the highlights, see the work behind them and celebrate the people who made it possible.</p></div>
            <div className="chapter-grid">
              {chapters.map((chapter) => {
                const Icon = chapter.icon;
                return <button className="chapter-card" key={chapter.id} onClick={() => openChapter(chapter.id)}>
                  <div className="card-top"><span>{chapter.number}</span><Icon size={21}/></div>
                  <div><div className="card-eyebrow">{chapter.eyebrow}</div><h3>{chapter.title}</h3><p>{chapter.description}</p></div>
                  <div className="card-link">{t("Open chapter")} <ArrowRight size={16}/></div>
                </button>;
              })}
            </div>
          </section>

          <section className="closing-band"><div className="section-kicker">{t("THE PEOPLE MAKE THE STORY")}</div><h2>{t("Every piece of work")}<br/>{t("has a story behind it.")}</h2><button className="btn btn-light" onClick={() => openChapter("people")}>{t("Meet the team")} <ArrowRight size={17}/></button></section>
        </main>
      ) : (
        <ChapterPage chapter={current} t={t} index={index} onBack={() => setActiveChapter(null)} onNext={nextChapter} onPrev={prevChapter} onPresent={() => setPresentation(true)} moments={moments} name={name} setName={setName} kind={kind} setKind={setKind} message={message} setMessage={setMessage} onAdd={addMoment}/>
      )}
      <footer className="footer"><span>GLOBAL EDITORIAL TEAM · ANNUAL EXPERIENCE</span><span>ONE TEAM. A WORLD OF WORK.</span></footer>
    </div>
  );
}

function ChapterPage({ chapter, t, index, onBack, onNext, onPrev, onPresent, moments, name, setName, kind, setKind, message, setMessage, onAdd }) {
  const Icon = chapter.icon;
  return <main className="chapter-page">
    <div className="chapter-toolbar"><button className="back-link" onClick={onBack}><ArrowLeft size={16}/> All chapters</button><span>CHAPTER {chapter.number} / 06</span><button className="btn btn-outline" onClick={onPresent}><Play size={15}/> Present this chapter</button></div>
    <section className="chapter-hero">
      <div className="chapter-hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/>{chapter.eyebrow}</div><h1>{chapter.title}</h1><p>{chapter.description}</p></div>
      <div className="chapter-number-art"><span>{chapter.number}</span><Icon size={54}/></div>
    </section>
    <section className="chapter-content">
      <div className="metric-panel"><div className="section-kicker">{t("THE HEADLINE")}</div><h2>{chapter.metric}</h2><p>{chapter.metricCaption}</p></div>
      <div className="content-split"><div><div className="section-kicker">{t("THE STORY")}</div><h2>{chapter.storyTitle}</h2><p>{chapter.story}</p></div><div className="contribution-panel"><div className="section-kicker">{chapter.contribution}</div><p>{chapter.contributionText}</p></div></div>
      {chapter.id === "moments" ? <ContributionWall t={t} moments={moments} name={name} setName={setName} kind={kind} setKind={setKind} message={message} setMessage={setMessage} onAdd={onAdd}/> : null}
      {chapter.id === "people" ? <div className="credits-placeholder"><div className="credits-stamp">WITH<br/>THANKS</div><div><h2>The people behind every detail.</h2><p>{chapter.proof}</p><div className="placeholder-pills"><span>Name</span><span>Role</span><span>Location</span><span>Portrait</span></div></div></div> : <div className="proof-panel"><div className="proof-icon"><Sparkles/></div><div><div className="section-kicker">{t("MAKE IT REAL")}</div><p>{chapter.proof}</p></div></div>}
    </section>
    <div className="chapter-pagination"><button onClick={onPrev} disabled={index===0}><ArrowLeft size={16}/> Previous</button><div className="progress-dots">{chapters.map((c,i)=><span key={c.id} className={i===index?"active":""}/>)}</div><button onClick={onNext} disabled={index===chapters.length-1}>{t("Next chapter")} <ArrowRight size={16}/></button></div>
  </main>;
}

function ContributionWall({ t, moments, name, setName, kind, setKind, message, setMessage, onAdd }) {
  return <section className="wall">
    <div className="wall-heading"><div><div className="section-kicker">{t("ADD YOUR VOICE")}</div><h2>{t("Leave a moment.")}<br/><span>{t("Make it part of the story.")}</span></h2></div><p>Share a proud moment, a lesson, a memory or a shout-out. Entries on this prototype stay in this browser.</p></div>
    <form className="moment-form" onSubmit={onAdd}>
      <div className="form-row"><label>{t("Your name")}<input value={name} onChange={e=>setName(e.target.value)} placeholder="Name or team"/></label><label>{t("Moment type")}<select value={kind} onChange={e=>setKind(e.target.value)}><option>Proud moment</option><option>Lesson learned</option><option>Team memory</option><option>Shout-out</option></select></label></div>
      <label>{t("Your moment")}<textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="What will you remember about this year?" rows="3" required/></label>
      <button className="btn btn-primary" type="submit">{t("Add to the wall")} <ArrowRight size={16}/></button>
    </form>
    <div className="moments-list">{moments.length ? moments.map((m,i)=><article className="moment-card" key={m.date || i}><div className="moment-mark"><Quote size={19}/></div><div><span>{m.type}</span><p>{m.message}</p><small>{m.name}</small></div></article>) : <div className="empty-wall">Your team's moments will appear here.</div>}</div>
  </section>;
}

function Presentation({ chapter, t, index, onNext, onPrev, onExit }) {
  return <div className="presentation">
    <header><div className="brand"><span className="brand-mark">M</span><span>GLOBAL EDITORIAL TEAM <small>ANNUAL EXPERIENCE</small></span></div><button className="present-exit" onClick={onExit}><X size={16}/> Exit presentation</button></header>
    <div className="present-body"><div className="present-index">CHAPTER {chapter.number} <span>—</span> 06</div><div className="present-layout"><div><div className="eyebrow"><span className="eyebrow-dot"/>{chapter.eyebrow}</div><h1>{chapter.title}</h1><p className="present-lede">{chapter.description}</p></div><div className="present-side"><div className="section-kicker">THE HEADLINE</div><h2>{chapter.metric}</h2><p>{chapter.metricCaption}</p><div className="present-divider"/><div className="section-kicker">{chapter.contribution}</div><p>{chapter.contributionText}</p></div></div><div className="present-story"><div className="section-kicker">THE STORY</div><h2>{chapter.storyTitle}</h2><p>{chapter.story}</p></div></div>
    <footer className="present-controls"><button onClick={onPrev} disabled={index===0}><ArrowLeft/> Previous</button><div className="present-progress">{chapters.map((c,i)=><span key={c.id} className={i===index?"active":""}/>)}</div><button onClick={onNext} disabled={index===chapters.length-1}>Next <ArrowRight/></button></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
