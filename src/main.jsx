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
  id: {"Home":"Beranda","Contribution wall":"Dinding kontribusi","Team credits":"Kredit tim","Phone preview":"Pratinjau ponsel","Desktop view":"Tampilan desktop","Name or team":"Nama atau tim","Proud moment":"Momen membanggakan","Lesson learned":"Pelajaran yang dipetik","Team memory":"Kenangan tim","Shout-out":"Apresiasi","What will you remember about this year?":"Apa yang akan Anda kenang dari tahun ini?","Share a proud moment, a lesson, a memory or a shout-out. Entries on this prototype stay in this browser.":"Bagikan momen membanggakan, pelajaran, kenangan, atau apresiasi. Entri pada prototipe ini tersimpan di peramban ini.","Your team moments will appear here.":"Momen tim Anda akan muncul di sini.","Skip to main content":"Lewati ke konten utama","Choose language":"Pilih bahasa","CHAPTER":"BAB","A YEAR IN REVIEW":"KILASAN SETAHUN","One team.":"Satu tim.","A world of work.":"Dunia karya.","THE WORK":"KARYA","THE CRAFT":"KEAHLIAN","THE PEOPLE":"ORANG-ORANG","ONE":"SATU","TEAM":"TIM","A WORLD OF WORK":"DUNIA KARYA","Look at what we achieved.":"Lihat apa yang telah kita capai.","Look at what it took.":"Lihat upaya di baliknya.","And look at what we did together. This experience brings the work, the craft and the people into one place.":"Dan lihat apa yang kita capai bersama. Pengalaman ini menyatukan karya, keahlian, dan orang-orang di baliknya.","GLOBAL KMM TEAM · ANNUAL EXPERIENCE":"TIM KMM GLOBAL · PENGALAMAN TAHUNAN","ONE TEAM. A WORLD OF WORK.":"SATU TIM. DUNIA KARYA.","Explore the year":"Jelajahi perjalanan tahun ini","Six chapters · One shared story":"Enam bab · Satu cerita bersama","SCROLL TO EXPLORE":"GULIR UNTUK MENJELAJAHI","THE STORY OF OUR YEAR":"CERITA TAHUN KAMI","EXPLORE THE EXPERIENCE":"JELAJAHI PENGALAMAN","Six chapters.":"Enam bab.","One team story.":"Satu cerita tim.","Open chapter":"Buka bab","THE PEOPLE MAKE THE STORY":"ORANG-ORANG YANG MEMBENTUK CERITA","Every piece of work":"Setiap karya","has a story behind it.":"memiliki cerita di baliknya.","Meet the team":"Temui tim","All chapters":"Semua bab","Present this chapter":"Presentasikan bab ini","THE HEADLINE":"POIN UTAMA","THE STORY":"CERITA","MAKE IT REAL":"WUJUDKAN","Previous":"Sebelumnya","Next chapter":"Bab berikutnya","ADD YOUR VOICE":"Sampaikan suara Anda","Leave a moment.":"Bagikan momen.","Make it part of the story.":"Jadikan bagian dari cerita.","Your name":"Nama Anda","Moment type":"Jenis momen","Your moment":"Momen Anda","Add to the wall":"Tambahkan ke dinding","Exit presentation":"Keluar dari presentasi"},
  fr: {"Home":"Accueil","Contribution wall":"Mur des contributions","Team credits":"Remerciements à l’équipe","Phone preview":"Aperçu mobile","Desktop view":"Vue ordinateur","Name or team":"Nom ou équipe","Proud moment":"Fierté","Lesson learned":"Leçon apprise","Team memory":"Souvenir d’équipe","Shout-out":"Remerciement","What will you remember about this year?":"Que retiendrez-vous de cette année ?","Share a proud moment, a lesson, a memory or a shout-out. Entries on this prototype stay in this browser.":"Partagez une réussite, un enseignement, un souvenir ou un remerciement. Les contributions de ce prototype restent dans ce navigateur.","Your team moments will appear here.":"Les contributions de l’équipe apparaîtront ici.","Skip to main content":"Aller au contenu principal","Choose language":"Choisir la langue","CHAPTER":"CHAPITRE","A YEAR IN REVIEW":"RÉTROSPECTIVE DE L’ANNÉE","One team.":"Une équipe.","A world of work.":"Un monde de réalisations.","THE WORK":"NOS RÉALISATIONS","THE CRAFT":"NOTRE SAVOIR-FAIRE","THE PEOPLE":"LES PERSONNES","ONE":"UNE","TEAM":"ÉQUIPE","A WORLD OF WORK":"UN MONDE DE RÉALISATIONS","Look at what we achieved.":"Voyons ce que nous avons accompli.","Look at what it took.":"Et tout ce qu’il a fallu pour y parvenir.","And look at what we did together. This experience brings the work, the craft and the people into one place.":"Et voyons ce que nous avons réalisé ensemble. Cette expérience réunit le travail, le savoir-faire et les personnes qui l’ont rendu possible.","GLOBAL EDITORIAL TEAM · ANNUAL EXPERIENCE":"ÉQUIPE ÉDITORIALE MONDIALE · RÉTROSPECTIVE ANNUELLE","ONE TEAM. A WORLD OF WORK.":"UNE ÉQUIPE. UN MONDE DE RÉALISATIONS.","Explore the year":"Explorer l’année","Six chapters · One shared story":"Six chapitres · Une histoire commune","SCROLL TO EXPLORE":"FAITES DÉFILER POUR EXPLORER","THE STORY OF OUR YEAR":"L’HISTOIRE DE NOTRE ANNÉE","EXPLORE THE EXPERIENCE":"EXPLORER L’EXPÉRIENCE","Six chapters.":"Six chapitres.","One team story.":"Une histoire d’équipe.","Open chapter":"Ouvrir le chapitre","THE PEOPLE MAKE THE STORY":"LES PERSONNES FONT L’HISTOIRE","Every piece of work":"Chaque réalisation","has a story behind it.":"a une histoire à raconter.","Meet the team":"Rencontrer l’équipe","All chapters":"Tous les chapitres","Present this chapter":"Présenter ce chapitre","THE HEADLINE":"À RETENIR","THE STORY":"L’HISTOIRE","MAKE IT REAL":"EN PRATIQUE","Previous":"Précédent","Next chapter":"Chapitre suivant","ADD YOUR VOICE":"PRENEZ LA PAROLE","Leave a moment.":"Partagez un moment.","Make it part of the story.":"Faites-en partie de l’histoire.","Your name":"Votre nom","Moment type":"Type de contribution","Your moment":"Votre contribution","Add to the wall":"Ajouter au mur","Exit presentation":"Quitter la présentation"}
};


const chapterCopy = {
 id: [
  {eyebrow:"PENCAPAIAN",title:"Apa yang berhasil kita wujudkan",description:"Hasil, tonggak pencapaian, dan kisah yang membentuk tahun kita.",metric:"Setahun penuh dampak",metricCaption:"Tambahkan pencapaian utama atau metrik portofolio yang telah disetujui.",storyTitle:"Perubahan di balik angka",story:"Tahun yang baik bukan sekadar daftar hasil. Tahun yang baik terlihat dari perubahan yang didukung oleh pekerjaan kita, orang-orang yang dijangkau, dan pertanyaan yang terbantu untuk dijawab.",contribution:"Kontribusi editorial",contributionText:"Tambahkan bagaimana tim editorial membantu membentuk, memperjelas, dan mengomunikasikan pekerjaan ini.",proof:"Tambahkan tautan laporan, cerita terbitan, contoh kampanye, atau cuplikan proyek yang telah disetujui."},
  {eyebrow:"KARYA",title:"Apa yang kita hasilkan",description:"Laporan, cerita, kampanye, dan konten yang membawa gagasan ke publik.",metric:"Karya yang terlihat",metricCaption:"Tambahkan jumlah konten dan tonggak penerbitan yang telah disetujui.",storyTitle:"Dari brief hingga terbit",story:"Setiap karya melewati proses pertanyaan, riset, draf, tinjauan, dan penyempurnaan. Bab ini menampilkan ragam karya dan pemikiran di baliknya.",contribution:"Sepanjang proses konten",contributionText:"Tunjukkan bagaimana perencanaan, penyuntingan, pemeriksaan kualitas, dan koordinasi membantu tim menghasilkan konten yang jelas dan bermanfaat.",proof:"Tambahkan laporan, blog, artikel opini, penjelasan, halaman web, dan materi kampanye pilihan."},
  {eyebrow:"KEAHLIAN",title:"Kualitas dan perbaikan",description:"Standar, sistem, dan keputusan kecil yang memperkuat keahlian kita.",metric:"Lebih baik sejak awal",metricCaption:"Tambahkan indikator kualitas, perbaikan proses, atau tonggak alur kerja.",storyTitle:"Pekerjaan di balik pekerjaan",story:"Kualitas sering terlihat dalam detail yang tidak pernah disadari pembaca. Bab ini menampilkan proses tersebut, mulai dari pertimbangan editorial hingga proses dan standar yang lebih konsisten.",contribution:"Keahlian editorial",contributionText:"Tambahkan contoh pengendalian kualitas, panduan gaya, aksesibilitas, dokumentasi proses, dan perbaikan alur kerja.",proof:"Tambahkan contoh sebelum dan sesudah, kutipan panduan gaya, daftar periksa, dan ringkasan kualitas yang disetujui."},
  {eyebrow:"DI SELURUH DUNIA",title:"Kolaborasi global",description:"Rekan kerja, konteks, dan percakapan yang menghubungkan pekerjaan kita.",metric:"Satu tim, beragam konteks",metricCaption:"Tambahkan wilayah, kantor, atau tonggak kolaborasi yang telah disetujui.",storyTitle:"Bekerja lintas batas",story:"Pekerjaan kita menghubungkan orang-orang lintas kantor, zona waktu, dan konteks. Bab ini merayakan kolaborasi yang memperkuat hasil kerja.",contribution:"Merangkai cerita",contributionText:"Tunjukkan bagaimana rekan editorial bekerja bersama tim lintas wilayah untuk membangun konteks, menjaga konsistensi, dan menjangkau audiens.",proof:"Tambahkan contoh regional, kolaborasi tim, serta konten yang diterjemahkan atau disesuaikan secara lokal."},
  {eyebrow:"MOMEN",title:"Hal yang akan kita kenang",description:"Momen membanggakan, pelajaran, kejutan, dan orang-orang yang membuat tahun ini berkesan.",metric:"Momen yang membekas",metricCaption:"Ajak tim menambahkan kenangan mereka di bawah ini.",storyTitle:"Setahun dari sudut pandang tim",story:"Pekerjaan hanya menceritakan sebagian kisah. Orang-orang yang mewujudkannya mengingat terobosan, kejutan, dan momen yang menyatukan tim.",contribution:"Momen Anda berarti",contributionText:"Bagikan momen membanggakan, pelajaran, kenangan tim, atau apresiasi. Prototipe ini hanya menyimpan entri di peramban ini.",proof:"Gunakan dinding kontribusi untuk menambahkan momen."},
  {eyebrow:"PENUTUP",title:"Orang-orang di balik karya",description:"Ucapan terima kasih kepada orang-orang yang mewujudkannya.",metric:"Kita mewujudkannya bersama",metricCaption:"Tambahkan nama, peran, lokasi, dan foto yang telah disetujui sebelum peluncuran.",storyTitle:"Nama-nama di balik karya",story:"Setiap brief, penyuntingan, percakapan, dan pemeriksaan akhir melibatkan seseorang. Bab penutup ini mengapresiasi orang-orang yang membentuk perjalanan tahun ini.",contribution:"Terima kasih",contributionText:"Ganti teks sementara ini dengan kredit dan ucapan terima kasih tim yang telah disetujui.",proof:"Tambahkan foto, nama, peran, dan lokasi anggota tim yang telah disetujui."}
 ],
 fr: [
  {eyebrow:"TEMPS FORTS",title:"Ce que nous avons rendu possible",description:"Les résultats, les étapes clés et les récits qui ont marqué notre année.",metric:"Une année d’impact",metricCaption:"Ajoutez la réalisation phare ou l’indicateur de portefeuille approuvé.",storyTitle:"Le changement derrière les chiffres",story:"Une année réussie ne se résume pas à une liste de réalisations. Elle se mesure aussi aux changements auxquels notre travail a contribué, aux personnes touchées et aux questions auxquelles il a aidé à répondre.",contribution:"Contribution éditoriale",contributionText:"Précisez comment l’équipe éditoriale a contribué à structurer, clarifier et présenter ce travail.",proof:"Ajoutez des liens vers des rapports approuvés, des articles publiés, des campagnes ou des exemples de projets."},
  {eyebrow:"NOS RÉALISATIONS",title:"Ce que nous avons créé",description:"Les rapports, récits, campagnes et contenus qui ont donné vie aux idées.",metric:"Le travail en perspective",metricCaption:"Ajoutez les volumes de contenus et les étapes de publication approuvés.",storyTitle:"Du brief à la publication",story:"Chaque publication passe par des questions, des recherches, des versions successives, des relectures et des améliorations. Ce chapitre présente la diversité du travail et la réflexion qui l’accompagne.",contribution:"Tout au long du parcours éditorial",contributionText:"Montrez comment la planification, la révision, le contrôle qualité et la coordination ont permis de produire des contenus clairs et utiles.",proof:"Ajoutez une sélection de rapports, articles, tribunes, explications, pages web et supports de campagne."},
  {eyebrow:"NOTRE SAVOIR-FAIRE",title:"Qualité et amélioration",description:"Les normes, les systèmes et les décisions qui ont renforcé notre savoir-faire.",metric:"Progresser par la méthode",metricCaption:"Ajoutez des indicateurs qualité, des améliorations de processus ou des étapes clés.",storyTitle:"Le travail derrière le travail",story:"La qualité se trouve souvent dans des détails que les lecteurs ne voient jamais. Ce chapitre met en lumière ce travail, du jugement éditorial à l’amélioration des processus et des normes.",contribution:"Le savoir-faire éditorial",contributionText:"Ajoutez des exemples de contrôle qualité, de guide de style, d’accessibilité, de documentation et d’amélioration des processus.",proof:"Ajoutez des exemples avant-après, des extraits du guide de style, des listes de contrôle et des résultats qualité approuvés."},
  {eyebrow:"À TRAVERS LE MONDE",title:"Collaboration internationale",description:"Les collègues, les contextes et les échanges qui ont relié nos travaux.",metric:"Une équipe, plusieurs contextes",metricCaption:"Ajoutez les zones géographiques, bureaux ou étapes de collaboration approuvés.",storyTitle:"Travailler au-delà des frontières",story:"Notre travail relie des personnes de différents bureaux, fuseaux horaires et contextes. Ce chapitre célèbre la collaboration qui a renforcé nos réalisations.",contribution:"Relier les récits",contributionText:"Montrez comment les collègues éditoriaux ont travaillé avec les équipes régionales pour apporter du contexte, préserver la cohérence et toucher les publics.",proof:"Ajoutez des exemples régionaux, des collaborations et des contenus traduits ou adaptés aux contextes locaux."},
  {eyebrow:"LES MOMENTS",title:"Ce dont nous nous souviendrons",description:"Les réussites, les enseignements, les surprises et les personnes qui ont marqué l’année.",metric:"Les moments qui restent",metricCaption:"Invitez l’équipe à partager ses souvenirs ci-dessous.",storyTitle:"Une année racontée par celles et ceux qui l’ont vécue",story:"Le travail ne raconte qu’une partie de l’histoire. Les personnes qui l’ont réalisé se souviennent des avancées, des imprévus et des moments qui ont rapproché l’équipe.",contribution:"Votre moment compte",contributionText:"Partagez une réussite, un enseignement, un souvenir d’équipe ou un remerciement. Dans ce prototype, les contributions restent dans ce navigateur.",proof:"Utilisez le mur des contributions pour ajouter un moment."},
  {eyebrow:"POUR CONCLURE",title:"Les personnes derrière le travail",description:"Un hommage aux personnes qui ont rendu tout cela possible.",metric:"C’est une réussite collective",metricCaption:"Ajoutez les noms, fonctions, lieux et photos approuvés avant le lancement.",storyTitle:"Les noms derrière les réalisations",story:"Derrière chaque brief, révision, échange et vérification finale, il y a une personne. Ce dernier chapitre rend hommage à celles et ceux qui ont façonné l’année.",contribution:"Avec nos remerciements",contributionText:"Remplacez ce texte provisoire par les crédits et remerciements approuvés de l’équipe.",proof:"Ajoutez les portraits, noms, fonctions et lieux approuvés des membres de l’équipe."}
 ]
};

const momentsSeed = [
  { name: "Editorial team", type: "Proud moment", message: "Add a shared team moment here when the group has approved it." }
];

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem("editorial-language") || "en");
  const t = (value) => labels[language]?.[value] || value;
  const chapterList = chapters.map((chapter,i)=>({...chapter,...(chapterCopy[language]?.[i] || {})}));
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

  const index = activeChapter ? chapterList.findIndex(c => c.id === activeChapter) : 0;
  const current = activeChapter ? chapterList[index] : chapterList[0];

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
    return <Presentation chapter={current} chapters={chapterList} t={t} index={index} onNext={nextChapter} onPrev={prevChapter} onExit={() => setPresentation(false)} onSelect={openChapter} />;
  }

  return (
    <div className={mobileView ? "app preview-mobile" : "app"}>
      <a className="skip-link" href="#main-content">{t("Skip to main content")}</a>
      <header className="topbar">
        <a className="brand" href="#" onClick={() => setActiveChapter(null)} aria-label="Home">
          <span className="brand-mark">M</span><span>GLOBAL KMM TEAM <small>ANNUAL EXPERIENCE</small></span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <button onClick={() => { setActiveChapter(null); setMenuOpen(false); }}>{t("Home")}</button>
          <button onClick={() => { openChapter("moments"); setMenuOpen(false); }}>{t("Contribution wall")}</button>
          <button onClick={() => { openChapter("people"); setMenuOpen(false); }}>{t("Team credits")}</button>
        </nav>
        <div className="top-actions">
          <label className="language-control"><span className="sr-only">Choose language</span><select aria-label={t("Choose language")} value={language} onChange={e=>setLanguage(e.target.value)}><option value="en">English</option><option value="id">Bahasa Indonesia</option><option value="fr">Français</option></select></label>
          <button className="view-toggle" onClick={() => setMobileView(v => !v)}><Monitor size={16}/><span>{mobileView ? t("Desktop view") : t("Phone preview")}</span></button>
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(v => !v)} aria-label={t("Menu")}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      {!activeChapter ? (
        <>
        <section className="kmm-video-intro" aria-labelledby="kmm-video-title">
          <div className="kmm-video-copy">
            <div className="section-kicker">{language === "id" ? "KENALI TIM KMM" : language === "fr" ? "DÉCOUVREZ L’ÉQUIPE KMM" : "MEET THE KMM TEAM"}</div>
            <h1 id="kmm-video-title">{language === "id" ? "Pengetahuan, pemasaran, dan dampak — bersama." : language === "fr" ? "Connaissances, marketing et impact — ensemble." : "Knowledge, marketing and impact — together."}</h1>
            <p>{language === "id" ? "Kenali tim Knowledge Management and Marketing serta cara kami berbagi pengetahuan, membentuk cerita, dan mendukung dampak MSC." : language === "fr" ? "Découvrez l’équipe Knowledge Management and Marketing et comment elle partage les connaissances, construit des récits et contribue à l’impact de MSC." : "Meet the Knowledge Management and Marketing team and discover how we share knowledge, shape stories and support MSC’s impact."}</p>
          </div>
          <div className="kmm-video-frame">
            <video controls playsInline preload="metadata" aria-label={language === "id" ? "Video pengenalan tim KMM" : language === "fr" ? "Vidéo de présentation de l’équipe KMM" : "KMM team introduction video"}>
              <source src="/ATM%20Introduction.mp4" type="video/mp4"/>
              {language === "id" ? "Browser Anda tidak mendukung pemutaran video." : language === "fr" ? "Votre navigateur ne prend pas en charge la lecture vidéo." : "Your browser does not support video playback."}
            </video>
          </div>
          <p className="kmm-video-caption">{language === "id" ? "Video pengenalan tim KMM" : language === "fr" ? "Vidéo de présentation de l’équipe KMM" : "KMM team introduction"}</p>
        </section>
        <main id="main-content" tabIndex="-1">
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot"/> {t("A YEAR IN REVIEW")}</div>
              <h1>{t("One team.")}<br/><em>{t("A world of work.")}</em></h1>
              <p className="hero-lede">{language === "id" ? "Setahun penuh gagasan, keahlian, dan kolaborasi — diceritakan oleh orang-orang yang mewujudkannya." : language === "fr" ? "Une année d’idées, de savoir-faire et de collaboration, racontée par celles et ceux qui l’ont rendue possible." : "A year of ideas, craft and collaboration — told by the people who made it happen."}</p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => openChapter("highlights")}>{t("Explore the year")} <ArrowRight size={17}/></button>
                <span className="hero-note">{t("Six chapters · One shared story")}</span>
              </div>
            </div>
            <div className="hero-art" aria-label="Six chapters of one team story">
              <div className="hero-ring ring-one"/><div className="hero-ring ring-two"/>
              <div className="orbit-label label-work">{t("THE WORK")}</div>
              <div className="orbit-label label-craft">{t("THE CRAFT")}</div>
              <div className="orbit-label label-people">{t("THE PEOPLE")}</div>
              <div className="hero-core"><span>{t("ONE")}</span><strong>{t("TEAM")}</strong><small>{t("A WORLD OF WORK")}</small></div>
              <span className="orbit-dot dot-a"/><span className="orbit-dot dot-b"/><span className="orbit-dot dot-c"/>
            </div>
            <div className="hero-bottom"><span>01 — 06</span><span>{t("SCROLL TO EXPLORE")} <ArrowDown size={14}/></span></div>
          </section>

          <section className="intro section-wrap">
            <div className="section-kicker">{t("THE STORY OF OUR YEAR")}</div>
            <div className="intro-grid"><h2>{t("Look at what we achieved.")}<br/><span>{t("Look at what it took.")}</span></h2><p>{t("And look at what we did together. This experience brings the work, the craft and the people into one place.")}</p></div>
          </section>

          <section className="podcast-section section-wrap" aria-labelledby="podcast-title">
            <div className="podcast-copy">
              <div className="section-kicker">{language === "id" ? "PODCAST TIM EDITORIAL" : language === "fr" ? "LE PODCAST DE L’ÉQUIPE ÉDITORIALE" : "THE KMM TEAM PODCAST"}</div>
              <h2 id="podcast-title">{language === "id" ? "Melihat ke depan, bersama-sama." : language === "fr" ? "Regarder vers l’avenir, ensemble." : "Looking ahead, together."}</h2>
              <p>{language === "id" ? "Dalam episode contoh ini, pimpinan tim berbagi prioritas, peluang, dan rencana untuk tahun mendatang." : language === "fr" ? "Dans cet épisode fictif, la direction de l’équipe partage ses priorités, ses perspectives et ses projets pour l’année à venir." : "In this sample episode, our team lead looks ahead to the priorities, opportunities and plans shaping the year to come."}</p>
              <div className="podcast-meta"><span>{language === "id" ? "PEMBICARA" : language === "fr" ? "INTERVENANT·E" : "GUEST"}</span><strong>{language === "id" ? "Pimpinan tim KMM" : language === "fr" ? "Responsable de l’équipe KMM" : "KMM team lead"}</strong><i/> <span>{language === "id" ? "EPISODE CONTOH" : language === "fr" ? "ÉPISODE DÉMO" : "SAMPLE EPISODE"}</span></div>
              <details className="podcast-details">
                <summary>{language === "id" ? "Lihat ringkasan episode" : language === "fr" ? "Voir le résumé de l’épisode" : "View episode outline"}</summary>
                <ul>
                  <li>{language === "id" ? "Apa yang ingin kita capai tahun depan" : language === "fr" ? "Ce que nous souhaitons accomplir l’an prochain" : "What we want to achieve next year"}</li>
                  <li>{language === "id" ? "Prioritas editorial dan cara kerja yang lebih baik" : language === "fr" ? "Les priorités éditoriales et de meilleures façons de travailler" : "Editorial priorities and better ways of working"}</li>
                  <li>{language === "id" ? "Peluang untuk berkolaborasi lintas wilayah" : language === "fr" ? "Les possibilités de collaboration entre régions" : "Opportunities to collaborate across regions"}</li>
                </ul>
              </details>
              <p className="podcast-note">{language === "id" ? "Audio contoh belum tersedia. Rekaman asli akan menampilkan pimpinan tim." : language === "fr" ? "Aucun fichier audio de démonstration pour le moment. L’enregistrement final mettra en vedette la direction de l’équipe." : "Demo audio is not available yet. The final recording will feature the team lead."}</p>
              <a className="podcast-reference" href="https://www.microsave.net/2022/08/04/the-central-bank-digital-currency-cbdc-and-its-value-to-the-economy/" target="_blank" rel="noreferrer">{language === "id" ? "Lihat contoh podcast MSC" : language === "fr" ? "Voir un exemple de podcast MSC" : "View MSC podcast example"} <ArrowRight size={14}/></a>
            </div>
            <div className="podcast-art" aria-hidden="true">
              <div className="podcast-art-orbit"/>
              <div className="podcast-cover"><span>MSC</span><strong>POD<br/>CAST</strong><small>{language === "id" ? "MELANGKAH KE DEPAN" : language === "fr" ? "CAP SUR L’AVENIR" : "THE YEAR AHEAD"}</small></div>
              <div className="podcast-wave"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div>
              <span className="podcast-sample">{language === "id" ? "EPISODE CONTOH" : language === "fr" ? "ÉPISODE DÉMO" : "SAMPLE EPISODE"}</span>
            </div>
          </section>

          <section className="chapters section-wrap">
            <div className="section-heading"><div><div className="section-kicker">{t("EXPLORE THE EXPERIENCE")}</div><h2>{t("Six chapters.")}<br/>{t("One team story.")}</h2></div><p>{language === "id" ? "Telusuri pencapaian, lihat proses di balik karya, dan rayakan orang-orang yang mewujudkannya." : language === "fr" ? "Découvrez les temps forts, le travail accompli et les personnes qui l’ont rendu possible." : "Move through the highlights, see the work behind them and celebrate the people who made it possible."}</p></div>
            <div className="chapter-grid">
              {chapterList.map((chapter) => {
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
        </>
      ) : (
        <ChapterPage chapter={current} chapters={chapterList} t={t} index={index} onBack={() => setActiveChapter(null)} onNext={nextChapter} onPrev={prevChapter} onPresent={() => setPresentation(true)} moments={moments} name={name} setName={setName} kind={kind} setKind={setKind} message={message} setMessage={setMessage} onAdd={addMoment}/>
      )}
      <footer className="footer"><span>{t("GLOBAL EDITORIAL TEAM · ANNUAL EXPERIENCE")}</span><span>{t("ONE TEAM. A WORLD OF WORK.")}</span></footer>
    </div>
  );
}

function ChapterPage({ chapter, chapters: chapterItems, t, index, onBack, onNext, onPrev, onPresent, moments, name, setName, kind, setKind, message, setMessage, onAdd }) {
  const Icon = chapter.icon;
  return <main className="chapter-page">
    <div className="chapter-toolbar"><button className="back-link" onClick={onBack}><ArrowLeft size={16}/> {t("All chapters")}</button><span>{t("CHAPTER")} {chapter.number} / 06</span><button className="btn btn-outline" onClick={onPresent}><Play size={15}/> {t("Present this chapter")}</button></div>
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
    <div className="chapter-pagination"><button onClick={onPrev} disabled={index===0}><ArrowLeft size={16}/> {t("Previous")}</button><div className="progress-dots">{chapterItems.map((c,i)=><span key={c.id} className={i===index?"active":""}/>)}</div><button onClick={onNext} disabled={index===chapters.length-1}>{t("Next chapter")} <ArrowRight size={16}/></button></div>
  </main>;
}

function ContributionWall({ t, moments, name, setName, kind, setKind, message, setMessage, onAdd }) {
  return <section className="wall">
    <div className="wall-heading"><div><div className="section-kicker">{t("ADD YOUR VOICE")}</div><h2>{t("Leave a moment.")}<br/><span>{t("Make it part of the story.")}</span></h2></div><p>{t("Share a proud moment, a lesson, a memory or a shout-out. Entries on this prototype stay in this browser.")}</p></div>
    <form className="moment-form" onSubmit={onAdd}>
      <div className="form-row"><label>{t("Your name")}<input value={name} onChange={e=>setName(e.target.value)} placeholder={t("Name or team")}/></label><label>{t("Moment type")}<select value={kind} onChange={e=>setKind(e.target.value)}><option>{t("Proud moment")}</option><option>{t("Lesson learned")}</option><option>{t("Team memory")}</option><option>{t("Shout-out")}</option></select></label></div>
      <label>{t("Your moment")}<textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder={t("What will you remember about this year?")} rows="3" required/></label>
      <button className="btn btn-primary" type="submit">{t("Add to the wall")} <ArrowRight size={16}/></button>
    </form>
    <div className="moments-list" aria-live="polite" aria-relevant="additions text">{moments.length ? moments.map((m,i)=><article className="moment-card" key={m.date || i}><div className="moment-mark"><Quote size={19}/></div><div><span>{m.type}</span><p>{m.message}</p><small>{m.name}</small></div></article>) : <div className="empty-wall">Your team's moments will appear here.</div>}</div>
  </section>;
}

function Presentation({ chapter, chapters: chapterItems, t, index, onNext, onPrev, onExit }) {
  return <div className="presentation">
    <header><div className="brand"><span className="brand-mark">M</span><span>GLOBAL EDITORIAL TEAM <small>ANNUAL EXPERIENCE</small></span></div><button className="present-exit" onClick={onExit}><X size={16}/> {t("Exit presentation")}</button></header>
    <div className="present-body"><div className="present-index">{t("CHAPTER")} {chapter.number} <span>—</span> 06</div><div className="present-layout"><div><div className="eyebrow"><span className="eyebrow-dot"/>{chapter.eyebrow}</div><h1>{chapter.title}</h1><p className="present-lede">{chapter.description}</p></div><div className="present-side"><div className="section-kicker">{t("THE HEADLINE")}</div><h2>{chapter.metric}</h2><p>{chapter.metricCaption}</p><div className="present-divider"/><div className="section-kicker">{chapter.contribution}</div><p>{chapter.contributionText}</p></div></div><div className="present-story"><div className="section-kicker">{t("THE STORY")}</div><h2>{chapter.storyTitle}</h2><p>{chapter.story}</p></div></div>
    <footer className="present-controls"><button onClick={onPrev} disabled={index===0}><ArrowLeft/> {t("Previous")}</button><div className="present-progress">{chapterItems.map((c,i)=><span key={c.id} className={i===index?"active":""}/>)}</div><button onClick={onNext} disabled={index===chapters.length-1}>{t("Next chapter")} <ArrowRight/></button></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
