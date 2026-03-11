import React, { useState, useEffect, useMemo, useRef } from 'react';

// ================= HELPER & REUSABLE COMPONENTS =================
const formatDate = (dateStr) => {
  if (!dateStr) return 'Present';
  const parts = dateStr.split('-');
  if (parts.length < 2) return dateStr; 
  const year = parts[0];
  const month = parseInt(parts[1], 10);
  if (isNaN(month) || month < 1 || month > 12) return dateStr; 
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[month - 1]} ${year}`;
};

const generateId = () => typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).substring(2);

const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      if (typeof window !== "undefined") window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {}
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};

const Input = ({ theme, ...props }) => (
  <input {...props} className={`w-full p-3.5 border rounded-xl text-sm outline-none transition-all duration-200 
    ${theme === 'dark' 
      ? 'bg-[#1A252C] border-transparent text-gray-200 placeholder-gray-500 focus:bg-[#223039] focus:border-[#8ac4c4] focus:ring-1 focus:ring-[#8ac4c4]' 
      : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#8ac4c4] focus:ring-1 focus:ring-[#8ac4c4]'} 
    ${props.className || ''}`} />
);

const TextArea = ({ theme, minHeight = "80px", ...props }) => (
  <textarea {...props} style={{ minHeight }} className={`w-full p-3.5 border rounded-xl text-sm outline-none transition-all duration-200 custom-scrollbar-thin resize-y 
    ${theme === 'dark' 
      ? 'bg-[#1A252C] border-transparent text-gray-200 placeholder-gray-500 focus:bg-[#223039] focus:border-[#8ac4c4] focus:ring-1 focus:ring-[#8ac4c4]' 
      : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#8ac4c4] focus:ring-1 focus:ring-[#8ac4c4]'} 
    ${props.className || ''}`} />
);

const Label = ({ theme, children }) => (
  <label className={`text-[11px] font-bold tracking-wider uppercase mb-2 block ml-1 ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
    {children}
  </label>
);

const i18n = {
  en: { about: "About Me", education: "Educational Background", projects: "Project Experience", experience: "Work Experience", skillsCert: "Skills & Certifications", coreSkills: "Core Skills", languages: "Languages", certifications: "Certifications", awards: "Awards", contact: "Contact", to: "To:", sincerely: "Sincerely," },
  id: { about: "Tentang Saya", education: "Riwayat Pendidikan", projects: "Pengalaman Proyek", experience: "Pengalaman Kerja", skillsCert: "Keterampilan & Sertifikasi", coreSkills: "Keterampilan Utama", languages: "Bahasa", certifications: "Sertifikasi", awards: "Penghargaan", contact: "Kontak", to: "Kepada Yth:", sincerely: "Hormat saya," }
};

// ================= APP UTAMA =================
function App() {
  const [template, setTemplate] = useLocalStorage('cv_template', 'modern');
  const [font, setFont] = useLocalStorage('cv_font', "'Times New Roman', Times, serif");
  const [language, setLanguage] = useLocalStorage('cv_lang', 'en'); 
  const [docType, setDocType] = useState('cv'); 
  const [viewMode, setViewMode] = useState('content'); 
  const [uiTheme, setUiTheme] = useLocalStorage('cv_ui_theme', 'dark');
  
  const [themeColor, setThemeColor] = useLocalStorage('cv_theme_color', '#8ac4c4'); 
  const [sidebarColor, setSidebarColor] = useLocalStorage('cv_sidebar_color', '#131c21'); 
  
  const defaultDataEN = {
    profilePic: null, name: 'ALEXANDER WRIGHT', title: 'Software Engineer & UI/UX Designer',
    email: 'alex.wright@email.com', phone: '(+1) 234-567-8900', address: 'Silicon Valley, CA',
    portfolio: 'alexwright.dev', linkedin: 'linkedin.com/in/alexwright', github: 'github.com/alexwright',
    summary: 'Proactive Information Systems undergraduate specializing in UI/UX Design and Fullstack Development. Experienced in leading academic projects and building web applications from concept to deployment.',
    skills: [{ id: generateId(), name: 'React' }, { id: generateId(), name: 'Next.js' }, { id: generateId(), name: 'Tailwind CSS' }, { id: generateId(), name: 'UI/UX Design' }, { id: generateId(), name: 'Figma' }],
    education: [{ id: generateId(), school: 'State University of Technology', degree: 'Bachelor of Information System', location: 'California, USA', startDate: '2020-08-01', endDate: '2024-05-01', gpa: '3.85', desc: ['Demonstrated strong interest in courses such as Web Programming and Information System Analysis & Design.'] }],
    projects: [{ id: generateId(), name: 'Eco-Market Redesign', role: 'Lead UI/UX Designer', location: 'Academic Project', startDate: '2023-02-01', endDate: '2023-06-01', desc: ['Designed aesthetic and responsive user interfaces for an e-commerce application using Figma.'] }],
    experiences: [{ id: generateId(), company: 'Innovatech Solutions', role: 'Frontend Developer Intern', location: 'San Francisco, CA', startDate: '2023-06-01', endDate: '2023-12-31', desc: ['Developed visual concepts and interface layouts focusing on intuitive navigation.'] }],
    certifications: [], awards: [], languages: [{ id: generateId(), name: 'English', level: 'Native' }, { id: generateId(), name: 'Spanish', level: 'Intermediate' }]
  };

  const defaultDataID = {
    ...defaultDataEN, title: 'Software Engineer & Desainer UI/UX',
    summary: 'Mahasiswa Sistem Informasi yang proaktif dengan spesialisasi dalam Desain UI/UX dan Pengembangan Fullstack. Berpengalaman dalam memimpin proyek akademik dan membangun aplikasi web dari konsep hingga peluncuran.',
    education: [{ ...defaultDataEN.education[0], degree: 'Sarjana Sistem Informasi', desc: ['Menunjukkan minat kuat pada mata kuliah seperti Pemrograman Web dan Analisis Sistem.'] }],
    projects: [{ ...defaultDataEN.projects[0], role: 'Desainer UI/UX Utama', location: 'Proyek Akademik', desc: ['Merancang antarmuka pengguna yang estetis dan responsif untuk aplikasi e-commerce menggunakan Figma.'] }],
    experiences: [{ ...defaultDataEN.experiences[0], role: 'Intern Frontend Developer', desc: ['Mengembangkan konsep visual dan tata letak antarmuka yang berfokus pada navigasi intuitif pengguna.'] }],
    languages: [{ id: generateId(), name: 'Inggris', level: 'Fasih' }, { id: generateId(), name: 'Indonesia', level: 'Penutur Asli' }]
  };

  const defaultLetterEN = {
    date: new Date().toISOString().split('T')[0], recipientName: 'Mr. Robert California', companyName: 'Tech Innovators Inc.', companyAddress: '123 Tech Boulevard\nSilicon Valley, CA 94043',
    body: 'Dear Mr. Robert California,\n\nThrough this letter, I would like to express my strong interest in joining your company as an entry-level Software Engineer. With a robust background in Information Systems and hands-on experience in UI/UX Design and Fullstack development, I am confident my skills will allow me to contribute positively to your dynamic team.\n\nThank you for considering my application.'
  };

  const defaultLetterID = {
    ...defaultLetterEN, recipientName: 'Bapak Robert California',
    body: 'Yth. Bapak Robert California,\n\nMelalui surat ini, saya ingin menyatakan ketertarikan saya untuk bergabung dengan perusahaan yang Bapak pimpin sebagai Software Engineer. Dengan latar belakang akademis di bidang Sistem Informasi dan pengalaman praktis dalam Desain UI/UX serta pengembangan Fullstack, saya yakin dapat berkontribusi positif bagi tim Anda.\n\nTerima kasih atas waktu dan pertimbangan Bapak.'
  };

  const [multiData, setMultiData] = useLocalStorage('cv_multilang_data', { en: defaultDataEN, id: defaultDataID });
  const [multiLetter, setMultiLetter] = useLocalStorage('cv_multilang_letter', { en: defaultLetterEN, id: defaultLetterID });

  const data = multiData[language];
  const coverLetter = multiLetter[language];
  const t = i18n[language];

  const updateData = (newData) => setMultiData(prev => ({ ...prev, [language]: newData }));
  const updateLetter = (newLetter) => setMultiLetter(prev => ({ ...prev, [language]: newLetter }));

  // ================= NATIVE DRAG AND DROP LOGIC =================
  const dragItem = useRef();
  const dragOverItem = useRef();

  const dragStart = (e, position) => { dragItem.current = position; };
  const dragEnter = (e, position) => { dragOverItem.current = position; };
  const drop = (e, field) => {
    if (dragItem.current === null || dragOverItem.current === null) return;
    const copyListItems = [...data[field]];
    const dragItemContent = copyListItems[dragItem.current];
    copyListItems.splice(dragItem.current, 1);
    copyListItems.splice(dragOverItem.current, 0, dragItemContent);
    dragItem.current = null;
    dragOverItem.current = null;
    updateData({ ...data, [field]: copyListItems });
  };

  // ================= LOGIKA ATS SCORE CHECKER =================
  const scoreStats = useMemo(() => {
    let base = 30;
    const isSummaryGood = data.summary?.length > 100;
    const hasEnoughExpProj = (data.experiences?.length || 0) + (data.projects?.length || 0) >= 2;
    const hasLinks = (data.linkedin?.length > 0) && (data.portfolio?.length > 0);
    const allDesc = [...(data.experiences || []), ...(data.projects || [])];
    const hasEmptyDesc = allDesc.some(item => !item.desc || item.desc.length === 0 || item.desc.some(b => b.trim() === ''));

    if (isSummaryGood) base += 20;
    if (hasEnoughExpProj) base += 30;
    if (hasLinks) base += 20;
    if (hasEmptyDesc) base -= 10;

    return { total: Math.max(0, Math.min(100, base)), isSummaryGood, hasEnoughExpProj, hasLinks, hasEmptyDesc };
  }, [data]);

  // Handlers CRUD
  const handleInput = (e) => updateData({ ...data, [e.target.name]: e.target.value });
  const handleCoverLetter = (e) => updateLetter({ ...coverLetter, [e.target.name]: e.target.value });
  const handlePhoto = (e) => {
    if (e.target.files && e.target.files[0]) {
      if (data.profilePic) URL.revokeObjectURL(data.profilePic); 
      const newPicUrl = URL.createObjectURL(e.target.files[0]);
      setMultiData(prev => ({ en: { ...prev.en, profilePic: newPicUrl }, id: { ...prev.id, profilePic: newPicUrl } }));
    }
  };
  
  const addItem = (field, templateObj) => updateData({ ...data, [field]: [...data[field], { id: generateId(), ...templateObj }] });
  const removeItem = (field, id) => updateData({ ...data, [field]: data[field].filter(item => item.id !== id) });
  const updateItem = (field, id, key, value) => updateData({ ...data, [field]: data[field].map(item => item.id === id ? { ...item, [key]: value } : item) });
  const addBullet = (field, id, key) => updateData({ ...data, [field]: data[field].map(item => item.id === id ? { ...item, [key]: [...item[key], ''] } : item) });
  const removeBullet = (field, id, key, bulletIndex) => updateData({ ...data, [field]: data[field].map(item => item.id === id ? { ...item, [key]: item[key].filter((_, i) => i !== bulletIndex) } : item) });
  const updateBullet = (field, id, key, bulletIndex, value) => updateData({ ...data, [field]: data[field].map(item => item.id === id ? { ...item, [key]: item[key].map((b, i) => i === bulletIndex ? value : b) } : item) });

  const renderContactLink = (item) => {
    if (item.includes('.com') || item.includes('.app') || item.includes('.dev') || item.includes('@')) return <span className="text-blue-700 underline">{item}</span>;
    return item;
  };

  // ================= TEMPLATE 1: ATS FORMAL CV =================
  const ATSTemplate = () => (
    <div className="cv-a4-wrapper p-[15mm] sm:p-[20mm] bg-white text-black leading-[1.4] flex flex-col box-border transition-all" style={{ fontFamily: font }}>
      <div className="text-center mb-6 relative break-inside-avoid">
        <h1 className="text-2xl font-bold uppercase tracking-wide mb-1 text-black">{data.name}</h1>
        <div className="text-[11px] text-black flex flex-wrap justify-center items-center">
          {[data.address, data.phone, data.email, data.portfolio, data.linkedin, data.github].filter(Boolean).map((item, index, arr) => (
              <span key={index}>{renderContactLink(item)}{index < arr.length - 1 && <span className="mx-2">|</span>}</span>
            ))}
        </div>
      </div>
      {data.summary && (
        <section className="mb-5 break-inside-avoid">
          <h2 className="text-[13px] font-bold uppercase text-black border-b-[1.5px] border-black pb-0.5 mb-2">{t.about}</h2>
          <p className="text-[11px] text-black text-justify leading-relaxed">{data.summary}</p>
        </section>
      )}
      {data.education.length > 0 && (
        <section className="mb-5">
          <h2 className="text-[13px] font-bold uppercase text-black border-b-[1.5px] border-black pb-0.5 mb-2 break-inside-avoid">{t.education}</h2>
          {data.education.map(edu => (
            <div key={edu.id} className="mb-4 break-inside-avoid">
              <div className="flex justify-between items-baseline"><h4 className="text-[12px] font-bold text-black">{edu.school}</h4><span className="text-[11px] font-bold text-black">{edu.location || `${formatDate(edu.startDate)} - ${formatDate(edu.endDate)}`}</span></div>
              <div className="flex justify-between items-baseline mt-[2px]"><span className="text-[11px] text-black">{edu.degree} {edu.gpa && <span>| GPA : {edu.gpa}</span>}</span>{edu.location && <span className="text-[11px] text-black">{formatDate(edu.startDate)} - {formatDate(edu.endDate)}</span>}</div>
              {edu.desc && edu.desc.length > 0 && (<ul className="list-disc list-outside ml-[18px] mt-1.5 space-y-1">{edu.desc.map((bullet, i) => bullet.trim() && <li key={i} className="text-[11px] text-black leading-relaxed pl-1 text-justify">{bullet}</li>)}</ul>)}
            </div>
          ))}
        </section>
      )}
      {data.projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-[13px] font-bold uppercase text-black border-b-[1.5px] border-black pb-0.5 mb-2 break-inside-avoid">{t.projects}</h2>
          {data.projects.map(proj => (
            <div key={proj.id} className="mb-4 break-inside-avoid">
              <div className="flex justify-between items-baseline"><h4 className="text-[12px] font-bold text-black">{proj.name}</h4><span className="text-[11px] font-bold text-black">{proj.location || (formatDate(proj.startDate) === formatDate(proj.endDate) ? formatDate(proj.startDate) : `${formatDate(proj.startDate)} - ${formatDate(proj.endDate)}`)}</span></div>
              <div className="flex justify-between items-baseline mt-[2px]"><span className="text-[11px] text-black italic">{proj.role}</span>{proj.location && <span className="text-[11px] text-black italic">{formatDate(proj.startDate) === formatDate(proj.endDate) ? formatDate(proj.startDate) : `${formatDate(proj.startDate)} - ${formatDate(proj.endDate)}`}</span>}</div>
              {proj.desc && proj.desc.length > 0 && (<ul className="list-disc list-outside ml-[18px] mt-1.5 space-y-1">{proj.desc.map((bullet, i) => bullet.trim() && <li key={i} className="text-[11px] text-black leading-relaxed pl-1 text-justify">{bullet.includes('Figma,') ? <span dangerouslySetInnerHTML={{__html: bullet.replace('Figma,', '<b>Figma</b>,')}}></span> : bullet}</li>)}</ul>)}
            </div>
          ))}
        </section>
      )}
      {data.experiences.length > 0 && (
        <section className="mb-5">
          <h2 className="text-[13px] font-bold uppercase text-black border-b-[1.5px] border-black pb-0.5 mb-2 break-inside-avoid">{t.experience}</h2>
          {data.experiences.map(exp => (
            <div key={exp.id} className="mb-4 break-inside-avoid">
              <div className="flex justify-between items-baseline"><h4 className="text-[12px] font-bold text-black">{exp.company}</h4><span className="text-[11px] font-bold text-black">{exp.location || `${formatDate(exp.startDate)} - ${formatDate(exp.endDate)}`}</span></div>
              <div className="flex justify-between items-baseline mt-[2px]"><span className="text-[11px] text-black italic">{exp.role}</span>{exp.location && <span className="text-[11px] text-black italic">{formatDate(exp.startDate)} - {formatDate(exp.endDate)}</span>}</div>
              {exp.desc && exp.desc.length > 0 && (<ul className="list-disc list-outside ml-[18px] mt-1.5 space-y-1">{exp.desc.map((bullet, i) => bullet.trim() && <li key={i} className="text-[11px] text-black leading-relaxed pl-1 text-justify">{bullet}</li>)}</ul>)}
            </div>
          ))}
        </section>
      )}
      {(data.skills.length > 0 || data.certifications.length > 0) && (
        <section className="mb-5 break-inside-avoid">
          <h2 className="text-[13px] font-bold uppercase text-black border-b-[1.5px] border-black pb-0.5 mb-2">{t.skillsCert}</h2>
          {data.skills.length > 0 && (<div className="mb-1.5 text-[11px]"><span className="font-bold text-black">{t.coreSkills}: </span>{data.skills.map(s => s.name).join(', ')}</div>)}
          {data.languages.length > 0 && (<div className="mb-1.5 text-[11px]"><span className="font-bold text-black">{t.languages}: </span>{data.languages.map(l => `${l.name} (${l.level})`).join(', ')}</div>)}
        </section>
      )}
    </div>
  );

  // ================= TEMPLATE 2: MODERN CV =================
  const ModernTemplate = () => (
    <div className="cv-a4-wrapper bg-white text-slate-800 flex box-border overflow-hidden transition-all" style={{ fontFamily: font }}>
      <div className="w-[32%] text-white p-[10mm] flex flex-col" style={{ backgroundColor: sidebarColor }}>
        {data.profilePic ? (
          <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full overflow-hidden border-[3px] shadow-lg mb-8" style={{ borderColor: themeColor }}><img src={data.profilePic} alt="Profile" className="w-full h-full object-cover" /></div>
        ) : (
          <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full border-[3px] mb-8 flex items-center justify-center text-xs text-center px-4" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.5)' }}>Upload Photo</div>
        )}
        <div className="mb-8"><h3 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] border-b pb-2 mb-4" style={{ color: themeColor, borderColor: 'rgba(255,255,255,0.1)' }}>{t.contact}</h3>
          <div className="space-y-4 text-[9px] sm:text-[10px] font-medium break-words">
            {data.email && <div className="flex gap-2 sm:gap-3 items-center"><span style={{ color: themeColor }}>✉</span><span className="leading-tight text-white/90">{data.email}</span></div>}
            {data.phone && <div className="flex gap-2 sm:gap-3 items-center"><span style={{ color: themeColor }}>☎</span><span className="leading-tight text-white/90">{data.phone}</span></div>}
            {data.address && <div className="flex gap-2 sm:gap-3 items-center"><span style={{ color: themeColor }}>📍</span><span className="leading-tight text-white/90">{data.address}</span></div>}
            {data.portfolio && <div className="flex gap-2 sm:gap-3 items-center"><span style={{ color: themeColor }}>🔗</span><span className="leading-tight text-white/90">{data.portfolio}</span></div>}
          </div>
        </div>
        <div className="mb-8"><h3 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] border-b pb-2 mb-4" style={{ color: themeColor, borderColor: 'rgba(255,255,255,0.1)' }}>{t.coreSkills}</h3>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">{data.skills.map((skill) => skill.name.trim() && (<span key={skill.id} className="px-1.5 sm:px-2 py-1 text-[8px] sm:text-[9px] font-bold rounded text-white border" style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.15)' }}>{skill.name}</span>))}</div>
        </div>
        <div><h3 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] border-b pb-2 mb-4" style={{ color: themeColor, borderColor: 'rgba(255,255,255,0.1)' }}>{t.languages}</h3>
          <div className="space-y-2 sm:space-y-3 text-[9px] sm:text-[10px]">{data.languages.map(lang => (<div key={lang.id} className="flex flex-col"><span className="font-bold text-white">{lang.name}</span><span className="italic" style={{ color: 'rgba(255,255,255,0.5)' }}>{lang.level}</span></div>))}</div>
        </div>
      </div>
      <div className="w-[68%] p-[10mm] sm:p-[12mm] bg-white flex flex-col">
        <div className="mb-6 sm:mb-8 break-inside-avoid"><h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-zinc-900 leading-none mb-2">{data.name}</h1><h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em]" style={{ color: themeColor }}>{data.title}</h2></div>
        {data.summary && <div className="mb-6 sm:mb-8 break-inside-avoid"><p className="text-[10px] sm:text-[11px] text-zinc-600 leading-relaxed font-medium text-justify">{data.summary}</p></div>}
        
        <div className="mb-6 relative"><h3 className="text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-zinc-900 mb-5 flex items-center gap-3 break-inside-avoid"><span className="w-6 sm:w-8 h-px bg-zinc-900"></span> {t.experience}</h3>
          <div className="border-l-[1.5px] border-zinc-200 ml-3 sm:ml-4 pl-4 sm:pl-5 space-y-5">
            {data.experiences.map(exp => (
              <div key={exp.id} className="relative break-inside-avoid">
                <div className="absolute w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full -left-[22px] sm:-left-[26px] top-1 border-[1.5px] border-white shadow-sm" style={{ backgroundColor: themeColor }}></div>
                <h4 className="text-[11px] sm:text-[12px] font-bold text-zinc-900 leading-none mb-1">{exp.company}</h4>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-1 sm:gap-0"><span className="text-[10px] sm:text-[11px] font-bold" style={{ color: themeColor }}>{exp.role}</span><span className="text-[8px] sm:text-[9px] font-bold bg-zinc-100 px-2 py-0.5 rounded text-zinc-500 whitespace-nowrap w-fit">{formatDate(exp.startDate)} - {formatDate(exp.endDate)}</span></div>
                {exp.desc && exp.desc.length > 0 && (<ul className="list-disc list-outside ml-3 mt-1.5 space-y-1">{exp.desc.map((bullet, i) => bullet.trim() && <li key={i} className="text-[9px] sm:text-[10px] text-zinc-600 leading-relaxed pl-1">{bullet}</li>)}</ul>)}
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-6 relative"><h3 className="text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-zinc-900 mb-5 flex items-center gap-3 break-inside-avoid"><span className="w-6 sm:w-8 h-px bg-zinc-900"></span> {t.projects}</h3>
          <div className="border-l-[1.5px] border-zinc-200 ml-3 sm:ml-4 pl-4 sm:pl-5 space-y-4">
            {data.projects.map(proj => (
              <div key={proj.id} className="relative break-inside-avoid">
                <div className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 bg-zinc-300 rounded-full -left-[20px] sm:-left-[25px] top-1.5"></div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-1 gap-1 sm:gap-0"><h4 className="text-[11px] sm:text-[12px] font-bold text-zinc-900 leading-tight pr-2">{proj.name} <span className="font-medium italic text-[9px] sm:text-[10px]" style={{ color: themeColor }}>| {proj.role}</span></h4><span className="text-[8px] sm:text-[9px] font-bold text-zinc-400 whitespace-nowrap">{formatDate(proj.startDate)} - {formatDate(proj.endDate)}</span></div>
                {proj.desc && proj.desc.length > 0 && (<ul className="list-disc list-outside ml-3 mt-1.5 space-y-1">{proj.desc.map((bullet, i) => bullet.trim() && <li key={i} className="text-[9px] sm:text-[10px] text-zinc-600 leading-relaxed pl-1">{bullet}</li>)}</ul>)}
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-6 relative"><h3 className="text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-zinc-900 mb-5 flex items-center gap-3 break-inside-avoid"><span className="w-6 sm:w-8 h-px bg-zinc-900"></span> {t.education}</h3>
          <div className="space-y-4 ml-3 sm:ml-4">
            {data.education.map(edu => (
              <div key={edu.id} className="break-inside-avoid">
                <h4 className="text-[11px] sm:text-[12px] font-bold text-zinc-900 mb-0.5">{edu.school}</h4>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs gap-1 sm:gap-0"><span className="text-zinc-600 font-medium text-[10px] sm:text-[11px]">{edu.degree}</span><span className="text-[8px] sm:text-[9px] font-bold text-zinc-400 whitespace-nowrap">{formatDate(edu.startDate)} - {formatDate(edu.endDate)}</span></div>
                {edu.gpa && <p className="text-[9px] sm:text-[10px] font-bold mt-1" style={{ color: themeColor }}>GPA: {edu.gpa}</p>}
                {edu.desc && edu.desc.length > 0 && (<ul className="list-none mt-1 space-y-1">{edu.desc.map((bullet, i) => bullet.trim() && <li key={i} className="text-[9px] sm:text-[10px] text-zinc-500 leading-relaxed">{bullet}</li>)}</ul>)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ================= TEMPLATES COVER LETTER =================
  const CoverLetterATS = () => (
    <div className="cv-a4-wrapper p-[15mm] sm:p-[20mm] bg-white text-black leading-relaxed flex flex-col box-border transition-all" style={{ fontFamily: font }}>
      <div className="text-center mb-10 border-b-[1.5px] border-black pb-6 relative break-inside-avoid">
        <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide mb-2 text-black">{data.name}</h1>
        <div className="text-[10px] sm:text-[11px] text-black flex flex-wrap justify-center items-center">
          {[data.address, data.phone, data.email, data.portfolio].filter(Boolean).map((item, index, arr) => (
              <span key={index}>{renderContactLink(item)}{index < arr.length - 1 && <span className="mx-2">|</span>}</span>
            ))}
        </div>
      </div>
      <div className="flex-1 text-[10px] sm:text-[11px] text-justify space-y-6">
        <div><p>{new Date(coverLetter.date).toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p></div>
        <div className="break-inside-avoid"><p className="font-bold">{coverLetter.recipientName}</p><p>{coverLetter.companyName}</p><p className="whitespace-pre-line">{coverLetter.companyAddress}</p></div>
        <div className="whitespace-pre-line leading-loose">{coverLetter.body}</div>
        <div className="pt-8 break-inside-avoid"><p className="mb-8">{t.sincerely}</p><p className="font-bold border-t border-black inline-block pt-1">{data.name}</p></div>
      </div>
    </div>
  );

  const CoverLetterModern = () => (
    <div className="cv-a4-wrapper bg-white text-slate-800 flex flex-col box-border overflow-hidden transition-all" style={{ fontFamily: font }}>
      <div className="w-full p-[10mm] sm:p-[15mm] flex flex-col sm:flex-row justify-between items-start sm:items-center text-white break-inside-avoid gap-4 sm:gap-0" style={{ backgroundColor: sidebarColor }}>
        <div className="flex items-center gap-4 sm:gap-6">
          {data.profilePic && (<div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-[3px] shadow-sm shrink-0" style={{ borderColor: themeColor }}><img src={data.profilePic} alt="Profile" className="w-full h-full object-cover" /></div>)}
          <div><h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-none mb-1 sm:mb-2">{data.name}</h1><h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em]" style={{ color: themeColor }}>{data.title}</h2></div>
        </div>
        <div className="text-[9px] sm:text-[10px] text-left sm:text-right space-y-1.5 opacity-90 w-full sm:w-auto">
          {data.email && <div className="flex sm:justify-end gap-2">{data.email} <span style={{ color: themeColor }}>✉</span></div>}
          {data.phone && <div className="flex sm:justify-end gap-2">{data.phone} <span style={{ color: themeColor }}>☎</span></div>}
          {data.address && <div className="flex sm:justify-end gap-2">{data.address} <span style={{ color: themeColor }}>📍</span></div>}
          {data.portfolio && <div className="flex sm:justify-end gap-2">{data.portfolio} <span style={{ color: themeColor }}>🔗</span></div>}
        </div>
      </div>
      <div className="p-[15mm] sm:p-[20mm] flex-1 flex flex-col text-[10px] sm:text-[11px] text-justify text-zinc-800 space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start break-inside-avoid gap-4 sm:gap-0">
          <div className="space-y-1"><p className="font-bold text-[11px] sm:text-[12px] text-zinc-900">{t.to}</p><p className="font-bold text-zinc-800">{coverLetter.recipientName}</p><p className="text-zinc-700">{coverLetter.companyName}</p><p className="whitespace-pre-line text-zinc-600">{coverLetter.companyAddress}</p></div>
          <div className="text-left sm:text-right"><p className="font-bold text-[11px] sm:text-[12px] text-zinc-900 border-b-2 pb-1" style={{ borderColor: themeColor }}>{new Date(coverLetter.date).toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p></div>
        </div>
        <div className="whitespace-pre-line leading-[1.8] text-zinc-700 flex-1">{coverLetter.body}</div>
        <div className="pt-4 break-inside-avoid"><p className="mb-6 sm:mb-8">{t.sincerely}</p><p className="font-bold text-zinc-900 text-[13px] sm:text-[14px]">{data.name}</p><p className="text-zinc-500 italic mt-1">{data.title}</p></div>
      </div>
    </div>
  );

  // ================= MAIN RENDER =================
  return (
    <div className={`flex flex-col h-screen w-full overflow-hidden font-sans relative transition-colors duration-300 ${uiTheme === 'dark' ? 'bg-[#0b1114] text-gray-200' : 'bg-slate-100 text-slate-700'}`}>
      
      {/* CSS INJECTION: CSS Zoom untuk memecahkan bug viewport Mobile */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300..900;1,300..900&display=swap');
        
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: ${uiTheme === 'dark' ? '#1e2a32' : '#cbd5e1'}; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: ${uiTheme === 'dark' ? '#2a3a44' : '#94a3b8'}; }
        
        .custom-scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar-thin::-webkit-scrollbar-thumb { background: ${uiTheme === 'dark' ? '#2a3a44' : '#cbd5e1'}; border-radius: 4px; }
        
        /* A4 Paper Responsive Logic via CSS Zoom */
        .cv-a4-wrapper {
           width: 210mm;
           min-height: 297mm;
           height: max-content;
           background-color: white;
           margin: 0 auto;
        }

        /* Auto-scale on mobile so it fits the screen width perfectly */
        @media screen and (max-width: 850px) {
           .cv-a4-wrapper { zoom: calc(90vw / 793.7); transform-origin: top center; }
        }

        /* Clean Print Logic */
        @media print {
          @page { size: A4; margin: 0; }
          body, html { width: 100%; height: auto !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; background: white !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .print-hidden { display: none !important; }
          .print-area { display: block !important; position: relative !important; width: 100% !important; height: auto !important; overflow: visible !important; margin: 0 !important; padding: 0 !important; box-shadow: none !important; border: none !important; background: white !important; }
          .cv-a4-wrapper { zoom: 1 !important; transform: none !important; width: 210mm !important; margin: 0 !important; }
          ::-webkit-scrollbar { display: none !important; opacity: 0 !important; width: 0 !important; height: 0 !important; }
        }
      `}} />

      {/* ================= NAVBAR ================= */}
      <header className={`h-16 border-b flex items-center justify-between px-4 md:px-8 z-50 shrink-0 print-hidden shadow-sm transition-colors duration-300 ${uiTheme === 'dark' ? 'bg-[#131c21] border-[#2a3a44]' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm text-[#0b1114]" style={{ backgroundColor: themeColor }}>CV</div>
          <div className={`font-black text-lg hidden sm:block ${uiTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Resume<span style={{ color: themeColor }}>Craft</span></div>
        </div>

        <div className={`flex p-1 rounded-lg border transition-colors ${uiTheme === 'dark' ? 'bg-[#0b1114] border-[#2a3a44]' : 'bg-slate-100 border-slate-200'}`}>
          <button onClick={() => setDocType('cv')} className={`px-3 sm:px-4 py-1.5 text-xs font-bold rounded-md transition-all ${docType === 'cv' ? (uiTheme === 'dark' ? 'bg-[#1A252C] text-white shadow-sm' : 'bg-white text-slate-800 shadow-sm') : (uiTheme === 'dark' ? 'text-gray-500 hover:text-white' : 'text-slate-500 hover:text-slate-800')}`}>Resume</button>
          <button onClick={() => setDocType('cover_letter')} className={`px-3 sm:px-4 py-1.5 text-xs font-bold rounded-md transition-all ${docType === 'cover_letter' ? (uiTheme === 'dark' ? 'bg-[#1A252C] text-white shadow-sm' : 'bg-white text-slate-800 shadow-sm') : (uiTheme === 'dark' ? 'text-gray-500 hover:text-white' : 'text-slate-500 hover:text-slate-800')}`}>Cover Letter</button>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
           {/* Dark Mode Toggle */}
           <button onClick={() => setUiTheme(uiTheme === 'dark' ? 'light' : 'dark')} className="text-lg sm:text-xl hover:scale-110 transition-transform cursor-pointer" title="Toggle Theme">
             {uiTheme === 'dark' ? '☀️' : '🌙'}
           </button>
           
           {/* Watermark Desktop */}
           <a href="https://ginartriadi.vercel.app" target="_blank" rel="noreferrer" className={`hidden md:block text-[11px] font-medium transition-colors ${uiTheme === 'dark' ? 'text-gray-500 hover:text-white' : 'text-slate-400 hover:text-slate-800'}`}>
             Made by <span style={{ color: themeColor }} className="font-bold tracking-wide hover:underline">Ginartriadi</span>
           </a>

           {/* Language Switch */}
           <div className={`flex rounded-lg border overflow-hidden transition-colors ${uiTheme === 'dark' ? 'bg-[#0b1114] border-[#2a3a44]' : 'bg-slate-100 border-slate-200'}`}>
             <button onClick={() => setLanguage('en')} className={`px-2.5 sm:px-3 py-1.5 text-[10px] font-bold transition-all ${language === 'en' ? (uiTheme === 'dark' ? 'text-[#0b1114]' : 'text-white') : (uiTheme === 'dark' ? 'text-gray-500 hover:bg-[#1A252C]' : 'text-slate-500 hover:bg-white')}`} style={{ backgroundColor: language === 'en' ? themeColor : 'transparent' }}>EN</button>
             <button onClick={() => setLanguage('id')} className={`px-2.5 sm:px-3 py-1.5 text-[10px] font-bold transition-all ${language === 'id' ? (uiTheme === 'dark' ? 'text-[#0b1114]' : 'text-white') : (uiTheme === 'dark' ? 'text-gray-500 hover:bg-[#1A252C]' : 'text-slate-500 hover:bg-white')}`} style={{ backgroundColor: language === 'id' ? themeColor : 'transparent' }}>ID</button>
           </div>
        </div>
      </header>

      {/* ================= MAIN WORKSPACE ================= */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        
        {/* === AREA KONTEN (FORM) === */}
        <div className={`${viewMode === 'content' ? 'flex' : 'hidden'} flex-col w-full h-full overflow-y-auto custom-scrollbar print-hidden`}>
          {/* pb-[190px] ensures form clears the floating dock comfortably */}
          <div className="w-full max-w-4xl mx-auto p-4 md:p-8 space-y-6 md:space-y-8 pb-[190px]">
            
            {/* SCORE DASHBOARD */}
            {docType === 'cv' && (
              <div className={`border rounded-2xl md:rounded-3xl p-4 md:p-6 flex flex-col sm:flex-row items-center gap-4 md:gap-6 shadow-sm transition-colors ${uiTheme === 'dark' ? 'bg-[#131c21] border-[#2a3a44]' : 'bg-white border-slate-200'}`}>
                <div className={`flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full border-[3px] shrink-0 ${uiTheme === 'dark' ? 'bg-[#0b1114]' : 'bg-slate-50'}`} style={{ borderColor: scoreStats.total >= 80 ? '#10b981' : scoreStats.total >= 50 ? '#f59e0b' : '#ef4444' }}>
                  <span className="text-lg md:text-xl font-black" style={{ color: scoreStats.total >= 80 ? '#10b981' : scoreStats.total >= 50 ? '#f59e0b' : '#ef4444' }}>{scoreStats.total}</span>
                </div>
                <div className="flex-1 text-center sm:text-left w-full">
                  <h3 className={`text-[11px] md:text-xs font-bold uppercase tracking-widest mb-1 ${uiTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>ATS Content Optimizer</h3>
                  <p className={`text-[10px] md:text-[11px] mb-3 ${uiTheme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>Lengkapi kriteria konten di bawah ini untuk skor resume maksimal.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                    <div className="flex items-center gap-2 text-[10px]"><span className="w-4 h-4 shrink-0 rounded-full flex items-center justify-center" style={{ backgroundColor: scoreStats.isSummaryGood ? '#10b98120' : '#ef444420', color: scoreStats.isSummaryGood ? '#10b981' : '#ef4444' }}>{scoreStats.isSummaryGood ? '✓' : '✗'}</span><span className={`truncate ${uiTheme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>Summary {">"} 100 karakter</span></div>
                    <div className="flex items-center gap-2 text-[10px]"><span className="w-4 h-4 shrink-0 rounded-full flex items-center justify-center" style={{ backgroundColor: scoreStats.hasEnoughExpProj ? '#10b98120' : '#ef444420', color: scoreStats.hasEnoughExpProj ? '#10b981' : '#ef4444' }}>{scoreStats.hasEnoughExpProj ? '✓' : '✗'}</span><span className={`truncate ${uiTheme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>Minimal 2 Pengalaman/Proyek</span></div>
                    <div className="flex items-center gap-2 text-[10px]"><span className="w-4 h-4 shrink-0 rounded-full flex items-center justify-center" style={{ backgroundColor: scoreStats.hasLinks ? '#10b98120' : '#ef444420', color: scoreStats.hasLinks ? '#10b981' : '#ef4444' }}>{scoreStats.hasLinks ? '✓' : '✗'}</span><span className={`truncate ${uiTheme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>Tautan LinkedIn & Portfolio</span></div>
                    <div className="flex items-center gap-2 text-[10px]"><span className="w-4 h-4 shrink-0 rounded-full flex items-center justify-center" style={{ backgroundColor: !scoreStats.hasEmptyDesc ? '#10b98120' : '#ef444420', color: !scoreStats.hasEmptyDesc ? '#10b981' : '#ef4444' }}>{!scoreStats.hasEmptyDesc ? '✓' : '✗'}</span><span className={`truncate ${uiTheme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>Tidak ada deskripsi kosong</span></div>
                  </div>
                </div>
              </div>
            )}

            {docType === 'cover_letter' ? (
              <div className={`border rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-sm space-y-6 transition-colors ${uiTheme === 'dark' ? 'bg-[#131c21] border-[#2a3a44]' : 'bg-white border-slate-200'}`}>
                <h3 className={`text-xs md:text-sm font-bold uppercase tracking-widest border-b pb-3 ${uiTheme === 'dark' ? 'text-white border-[#2a3a44]' : 'text-slate-900 border-slate-200'}`}>Informasi Surat Lamaran</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                  <div className="md:col-span-2"><Label theme={uiTheme}>Tanggal Surat</Label><Input theme={uiTheme} type="date" name="date" value={coverLetter.date} onChange={handleCoverLetter} style={{ colorScheme: uiTheme }} /></div>
                  <div><Label theme={uiTheme}>Nama HRD / Penerima</Label><Input theme={uiTheme} name="recipientName" value={coverLetter.recipientName} onChange={handleCoverLetter} /></div>
                  <div><Label theme={uiTheme}>Nama Perusahaan Tujuan</Label><Input theme={uiTheme} name="companyName" value={coverLetter.companyName} onChange={handleCoverLetter} /></div>
                  <div className="md:col-span-2"><Label theme={uiTheme}>Alamat Perusahaan</Label><TextArea theme={uiTheme} name="companyAddress" value={coverLetter.companyAddress} onChange={handleCoverLetter} minHeight="80px" /></div>
                  <div className="md:col-span-2"><Label theme={uiTheme}>Isi Surat Lamaran</Label><TextArea theme={uiTheme} name="body" value={coverLetter.body} onChange={handleCoverLetter} minHeight="300px" /></div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* PERSONAL INFO */}
                <div className={`border rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-sm space-y-6 transition-colors ${uiTheme === 'dark' ? 'bg-[#131c21] border-[#2a3a44]' : 'bg-white border-slate-200'}`}>
                  <h3 className={`text-xs md:text-sm font-bold uppercase tracking-widest border-b pb-3 ${uiTheme === 'dark' ? 'text-white border-[#2a3a44]' : 'text-slate-900 border-slate-200'}`}>Personal Information</h3>
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <div className={`w-24 h-24 rounded-full border-2 border-dashed flex flex-col items-center justify-center overflow-hidden relative cursor-pointer transition-colors shrink-0 ${uiTheme === 'dark' ? 'bg-[#1A252C] border-[#8ac4c4]/50 hover:border-[#8ac4c4]' : 'bg-slate-50 border-[#8ac4c4]/50 hover:border-[#8ac4c4]'}`}>
                      {data.profilePic ? <img src={data.profilePic} alt="Profile" className="w-full h-full object-cover" /> : <><span className="text-xl">📷</span><span className="text-[10px] text-gray-500 mt-1">Photo</span></>}
                      <input type="file" accept="image/*" onChange={handlePhoto} className="absolute inset-0 opacity-0 cursor-pointer" title="Upload Photo" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 flex-1 w-full">
                      <div className="md:col-span-2"><Label theme={uiTheme}>Full Name</Label><Input theme={uiTheme} name="name" value={data.name} onChange={handleInput} /></div>
                      <div className="md:col-span-2"><Label theme={uiTheme}>Professional Title</Label><Input theme={uiTheme} name="title" value={data.title} onChange={handleInput} /></div>
                      <div><Label theme={uiTheme}>Email</Label><Input theme={uiTheme} name="email" value={data.email} onChange={handleInput} /></div>
                      <div><Label theme={uiTheme}>Phone</Label><Input theme={uiTheme} name="phone" value={data.phone} onChange={handleInput} /></div>
                      <div className="col-span-1 md:col-span-2"><Label theme={uiTheme}>Location (City, Country)</Label><Input theme={uiTheme} name="address" value={data.address} onChange={handleInput} /></div>
                      <div><Label theme={uiTheme}>LinkedIn URL</Label><Input theme={uiTheme} name="linkedin" value={data.linkedin} onChange={handleInput} /></div>
                      <div><Label theme={uiTheme}>Portfolio URL</Label><Input theme={uiTheme} name="portfolio" value={data.portfolio} onChange={handleInput} /></div>
                      <div className="col-span-1 md:col-span-2"><Label theme={uiTheme}>About Me / Professional Summary</Label><TextArea theme={uiTheme} name="summary" value={data.summary} onChange={handleInput} minHeight="120px" /></div>
                    </div>
                  </div>
                </div>

                {/* DYNAMIC LISTS DGN DRAG & DROP */}
                {[
                  { key: 'experiences', title: 'Work Experience', default: { company: '', role: '', location: '', startDate: '', endDate: '', desc: [''] }, fields: [{f: 'company', p: 'Company Name', w:'full'}, {f: 'role', p: 'Job Title', w:'full'}, {f: 'location', p: 'Location (Optional)', w:'full'}, {f: 'startDate', l: 'Start Date', w:'half', type: 'date'}, {f: 'endDate', l: 'End Date', w:'half', type: 'date'}, {f: 'desc', p: 'Responsibility Bullet Point', w:'full', type: 'bullet'}] },
                  { key: 'education', title: 'Education', default: { school: '', degree: '', location: '', startDate: '', endDate: '', gpa: '', desc: [] }, fields: [{f: 'school', p: 'Institution Name', w:'full'}, {f: 'degree', p: 'Degree/Major', w:'full'}, {f: 'location', p: 'Location (Optional)', w:'full'}, {f: 'startDate', l: 'Start Date', w:'half', type: 'date'}, {f: 'endDate', l: 'End Date', w:'half', type: 'date'}, {f: 'gpa', p: 'GPA', w:'half'}, {f: 'desc', p: 'Bullet Points', w:'full', type: 'bullet'}] },
                  { key: 'projects', title: 'Projects', default: { name: '', role: '', location: '', startDate: '', endDate: '', desc: [''] }, fields: [{f: 'name', p: 'Project Name', w:'full'}, {f: 'role', p: 'Your Role', w:'full'}, {f: 'location', p: 'Context/Location (Optional)', w:'full'}, {f: 'startDate', l: 'Start Date', w:'half', type: 'date'}, {f: 'endDate', l: 'End Date', w:'half', type: 'date'}, {f: 'desc', p: 'Description (Bullet Points)', w:'full', type: 'bullet'}] }
                ].map((section) => (
                  <div key={section.key} className={`border rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-sm space-y-6 transition-colors ${uiTheme === 'dark' ? 'bg-[#131c21] border-[#2a3a44]' : 'bg-white border-slate-200'}`}>
                    <h3 className={`text-xs md:text-sm font-bold uppercase tracking-widest border-b pb-3 ${uiTheme === 'dark' ? 'text-white border-[#2a3a44]' : 'text-slate-900 border-slate-200'}`}>{section.title}</h3>
                    <div className="space-y-6">
                      {data[section.key].map((item, index) => (
                        <div 
                          key={item.id} draggable={true} onDragStart={(e) => dragStart(e, index)} onDragEnter={(e) => dragEnter(e, index)} onDragEnd={(e) => drop(e, section.key)} onDragOver={(e) => e.preventDefault()}
                          className={`p-4 md:p-5 border rounded-2xl relative group transition-colors ${uiTheme === 'dark' ? 'bg-[#1A252C]/60 border-[#2a3a44]/50 hover:border-[#8ac4c4]/50' : 'bg-slate-50 border-slate-200 hover:border-[#8ac4c4]/50'}`}
                        >
                          <div className={`absolute top-2 left-2 cursor-grab active:cursor-grabbing p-2 ${uiTheme === 'dark' ? 'text-gray-500 hover:text-white' : 'text-slate-400 hover:text-slate-800'}`} title="Drag to reorder"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16"></path></svg></div>
                          <button onClick={() => removeItem(section.key, item.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 font-bold p-2 text-lg">✕</button>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mt-8 md:mt-6">
                            {section.fields.map(field => {
                              if (field.type === 'date') return <div key={field.f} className="w-full"><Label theme={uiTheme}>{field.l}</Label><Input theme={uiTheme} type="date" value={item[field.f]} onChange={(e) => updateItem(section.key, item.id, field.f, e.target.value)} style={{ colorScheme: uiTheme }} /></div>;
                              if (field.type === 'bullet') return (
                                <div key={field.f} className="col-span-1 md:col-span-2 w-full mt-2">
                                  <Label theme={uiTheme}>{field.p}</Label>
                                  <div className="space-y-3 mt-2">
                                    {item[field.f].map((bullet, bIndex) => (
                                      <div key={bIndex} className="flex items-start gap-2 sm:gap-3 relative">
                                        <div className={`mt-4 w-2 h-2 rounded-full shrink-0 ${uiTheme === 'dark' ? 'bg-gray-600' : 'bg-slate-400'}`}></div>
                                        <TextArea theme={uiTheme} value={bullet} onChange={(e) => updateBullet(section.key, item.id, field.f, bIndex, e.target.value)} minHeight="60px" />
                                        <button onClick={() => removeBullet(section.key, item.id, field.f, bIndex)} className={`mt-2.5 border hover:bg-red-500 hover:text-white hover:border-red-500 w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${uiTheme === 'dark' ? 'bg-[#1A252C] border-[#2a3a44] text-gray-500' : 'bg-white border-slate-200 text-slate-500'}`}>✕</button>
                                      </div>
                                    ))}
                                  </div>
                                  <button onClick={() => addBullet(section.key, item.id, field.f)} className={`mt-4 text-xs font-bold uppercase tracking-wide px-4 py-2 rounded-xl transition-all ${uiTheme === 'dark' ? 'bg-[#0b1114] text-[#8ac4c4] hover:text-white' : 'bg-slate-100 text-[#8ac4c4] hover:text-slate-800'}`}>+ Add Bullet Point</button>
                                </div>
                              );
                              return <div key={field.f} className={field.w === 'full' ? 'col-span-1 md:col-span-2' : ''}><Label theme={uiTheme}>{field.p}</Label><Input theme={uiTheme} value={item[field.f]} onChange={(e) => updateItem(section.key, item.id, field.f, e.target.value)} placeholder={field.p} /></div>;
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => addItem(section.key, section.default)} className={`w-full py-4 border-2 border-dashed font-bold rounded-2xl transition-all text-[#8ac4c4] ${uiTheme === 'dark' ? 'border-[#2a3a44] hover:bg-[#1A252C] hover:border-[#8ac4c4]' : 'border-slate-200 hover:bg-slate-50 hover:border-[#8ac4c4]'}`}>+ Add New {section.title}</button>
                  </div>
                ))}

                {/* SKILLS & LANGUAGES */}
                <div className={`border rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-sm space-y-6 transition-colors ${uiTheme === 'dark' ? 'bg-[#131c21] border-[#2a3a44]' : 'bg-white border-slate-200'}`}>
                   <h3 className={`text-xs md:text-sm font-bold uppercase tracking-widest border-b pb-3 ${uiTheme === 'dark' ? 'text-white border-[#2a3a44]' : 'text-slate-900 border-slate-200'}`}>Skills & Languages</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div>
                       <Label theme={uiTheme}>Technical Skills</Label>
                       <div className="flex flex-wrap gap-2 mb-4">
                         {data.skills.map(skill => (
                           <div key={skill.id} className={`relative flex items-center border rounded-xl pr-8 pl-3 py-1.5 focus-within:border-[#8ac4c4] transition-all ${uiTheme === 'dark' ? 'bg-[#1A252C] border-[#2a3a44]' : 'bg-slate-50 border-slate-200'}`}>
                             <input value={skill.name} onChange={(e) => updateItem('skills', skill.id, 'name', e.target.value)} placeholder="Skill..." className={`bg-transparent text-sm font-medium outline-none w-24 ${uiTheme === 'dark' ? 'text-white' : 'text-slate-800'}`} />
                             <button onClick={() => removeItem('skills', skill.id)} className="absolute right-2 text-gray-500 hover:text-red-500 text-[10px] font-bold p-1">✕</button>
                           </div>
                         ))}
                       </div>
                       <button onClick={() => addItem('skills', { name: '' })} className={`px-4 py-2 text-[#8ac4c4] text-xs font-bold rounded-xl transition-all ${uiTheme === 'dark' ? 'bg-[#1A252C] hover:bg-[#223039]' : 'bg-slate-100 hover:bg-slate-200'}`}>+ Add Skill</button>
                     </div>
                     <div>
                       <Label theme={uiTheme}>Languages</Label>
                       <div className="space-y-3 mb-4">
                         {data.languages.map(lang => (
                           <div key={lang.id} className="flex gap-2 sm:gap-3 relative">
                             <Input theme={uiTheme} placeholder="Language" value={lang.name} onChange={(e) => updateItem('languages', lang.id, 'name', e.target.value)} />
                             <Input theme={uiTheme} placeholder="Level (e.g., Native)" value={lang.level} onChange={(e) => updateItem('languages', lang.id, 'level', e.target.value)} />
                             <button onClick={() => removeItem('languages', lang.id)} className={`border hover:bg-red-500 hover:border-red-500 hover:text-white text-gray-500 w-12 h-11 sm:h-[46px] rounded-xl flex items-center justify-center font-bold transition-all shrink-0 ${uiTheme === 'dark' ? 'bg-[#1A252C] border-[#2a3a44]' : 'bg-white border-slate-200'}`}>✕</button>
                           </div>
                         ))}
                       </div>
                       <button onClick={() => addItem('languages', { name: '', level: '' })} className={`px-4 py-2 text-[#8ac4c4] text-xs font-bold rounded-xl transition-all ${uiTheme === 'dark' ? 'bg-[#1A252C] hover:bg-[#223039]' : 'bg-slate-100 hover:bg-slate-200'}`}>+ Add Language</button>
                     </div>
                   </div>
                </div>

                {/* WATERMARK MOBILE / BOTTOM FORM */}
                <div className="text-center pt-4 text-[11px] md:hidden">
                  <span className={uiTheme === 'dark' ? 'text-gray-500' : 'text-slate-400'}>Crafted with 💻 by </span> 
                  <a href="https://ginartriadi.vercel.app" target="_blank" rel="noreferrer" className="font-bold transition-colors hover:underline" style={{ color: themeColor }}>Ginartriadi</a>
                </div>
                
              </div>
            )}
          </div>
        </div>

        {/* === AREA DESAIN & PREVIEW === */}
        <div className={`${viewMode === 'preview' ? 'flex' : 'hidden'} flex-col w-full h-full relative print-area cv-preview-container ${uiTheme === 'dark' ? 'bg-[#0b1114]' : 'bg-slate-200'}`}>
          
          {/* Settings Toolbar (Hanya di mode preview) */}
          <div className={`h-16 border-b flex items-center justify-start sm:justify-center px-4 gap-4 md:gap-8 shrink-0 print-hidden shadow-md z-20 overflow-x-auto custom-scrollbar-thin transition-colors ${uiTheme === 'dark' ? 'bg-[#131c21] border-[#2a3a44]' : 'bg-white border-slate-200'}`}>
             <div className="flex items-center gap-2 shrink-0">
               <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest hidden md:block">Template</span>
               <div className={`flex p-1 rounded-lg ${uiTheme === 'dark' ? 'bg-[#1A252C]' : 'bg-slate-100'}`}>
                 <button onClick={() => setTemplate('ats')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${template === 'ats' ? (uiTheme === 'dark' ? 'bg-[#223039] text-white shadow-sm' : 'bg-white text-slate-800 shadow-sm') : 'text-gray-500'}`}>ATS</button>
                 <button onClick={() => setTemplate('modern')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${template === 'modern' ? (uiTheme === 'dark' ? 'bg-[#223039] text-white shadow-sm' : 'bg-white text-slate-800 shadow-sm') : 'text-gray-500'}`}>Modern</button>
               </div>
             </div>
             
             <div className={`w-px h-6 shrink-0 hidden sm:block ${uiTheme === 'dark' ? 'bg-[#2a3a44]' : 'bg-slate-200'}`}></div>
             
             <div className="flex items-center gap-2 shrink-0">
               <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest hidden md:block">Font</span>
               <select value={font} onChange={(e) => setFont(e.target.value)} className={`border rounded-lg text-xs px-3 py-2 outline-none cursor-pointer ${uiTheme === 'dark' ? 'bg-[#1A252C] border-[#2a3a44] text-white' : 'bg-white border-slate-200 text-slate-800'}`}>
                 <option value="'Times New Roman', Times, serif">Times New Roman</option>
                 <option value="'Montserrat', sans-serif">Montserrat</option>
                 <option value="Arial, Helvetica, sans-serif">Arial</option>
               </select>
             </div>

             {template === 'modern' && (
               <>
                 <div className={`w-px h-6 shrink-0 hidden sm:block ${uiTheme === 'dark' ? 'bg-[#2a3a44]' : 'bg-slate-200'}`}></div>
                 <div className="flex items-center gap-4 shrink-0">
                   <div className="flex items-center gap-2">
                     <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest hidden md:block">Accent</span>
                     <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)} className="w-6 h-6 p-0 border-0 rounded cursor-pointer bg-transparent" />
                   </div>
                   <div className="flex items-center gap-2">
                     <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest hidden md:block">Sidebar</span>
                     <input type="color" value={sidebarColor} onChange={(e) => setSidebarColor(e.target.value)} className="w-6 h-6 p-0 border-0 rounded cursor-pointer bg-transparent" />
                   </div>
                 </div>
               </>
             )}
          </div>

          <div className="flex-1 overflow-y-auto overflow-x-hidden text-center py-6 pb-40 print:p-0 print:overflow-visible">
            <div className="cv-a4-wrapper shadow-2xl transition-all duration-300 print:shadow-none inline-block text-left relative">
               {docType === 'cover_letter' ? (template === 'ats' ? <CoverLetterATS /> : <CoverLetterModern />) : (template === 'ats' ? <ATSTemplate /> : <ModernTemplate />)}
            </div>
          </div>
        </div>

      </main>

      {/* ================= FLOATING NAVIGATION DOCK (CENTRAL TOGGLE) ================= */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 max-w-[95vw] w-max backdrop-blur-xl border p-1.5 rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] z-50 flex items-center gap-1 sm:gap-1.5 print-hidden transition-colors ${uiTheme === 'dark' ? 'bg-[#1A252C]/95 border-[#2a3a44]' : 'bg-white/95 border-slate-200 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)]'}`}>
         <button onClick={() => setViewMode('content')} className={`px-4 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${viewMode === 'content' ? (uiTheme === 'dark' ? 'bg-[#0f161b] text-white shadow-md' : 'bg-slate-100 text-slate-800 shadow-sm') : (uiTheme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#223039]' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50')}`}>
           📝 <span className="hidden sm:inline">Isi Konten</span>
         </button>
         <button onClick={() => setViewMode('preview')} className={`px-4 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${viewMode === 'preview' ? (uiTheme === 'dark' ? 'bg-[#0f161b] text-white shadow-md' : 'bg-slate-100 text-slate-800 shadow-sm') : (uiTheme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#223039]' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50')}`}>
           🎨 <span className="hidden sm:inline">Preview</span>
         </button>
         <div className={`w-px h-6 mx-1 sm:mx-2 ${uiTheme === 'dark' ? 'bg-[#2a3a44]' : 'bg-slate-200'}`}></div>
         <button onClick={() => { setViewMode('preview'); setTimeout(() => window.print(), 100); }} className={`px-4 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 transition-transform active:scale-95 shadow-md hover:opacity-90 ${uiTheme === 'dark' ? 'text-[#0f161b]' : 'text-white'}`} style={{ backgroundColor: themeColor }}>
            🖨️ <span className="hidden sm:inline">Unduh PDF</span>
         </button>
      </div>

    </div>
  );
}

export default App;