/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Plus, Trash2, GraduationCap, BarChart3, Download, FileText, AlertCircle, Moon, Sun, ShieldCheck, X, Globe, ChevronDown } from 'lucide-react';
import { toPng } from 'html-to-image';
import { motion, AnimatePresence } from 'motion/react';

interface Subject {
  id: string;
  name: string;
  marksObtained: string;
  totalMarks: string;
}

const TRANSLATIONS = {
  en: {
    appTitle: 'GradeMaster',
    subjectsHeading: 'Subjects',
    colSubjectName: 'Subject Name',
    colObtained: 'Obtained',
    colTotal: 'Total',
    placeholderSubject: 'e.g. Mathematics',
    removeSubject: 'Remove Subject',
    errorExceed: 'Obtained marks cannot exceed total marks',
    addSubject: 'Add Subject',
    reportCard: 'Report Card',
    percentage: 'Percentage',
    statusPass: 'PASS',
    statusFail: 'FAIL',
    statusCheckErrors: 'CHECK ERRORS',
    statusEnterMarks: 'ENTER MARKS',
    btnTextReport: 'Download Text Report',
    btnImageResult: 'Download Result Image',
    rightsReserved: 'All rights reserved.',
    securityPrivacy: 'Security & Privacy',
    understood: 'Understood',
    modalPoint1Title: '1. Local Processing Only',
    modalPoint1Desc: 'GradeMaster is a client-side application. All calculations and logic happen directly within your web browser. We do not transmit your grades, subject names, or any other input data to any external servers.',
    modalPoint2Title: '2. Data Persistence',
    modalPoint2Desc: 'To provide a seamless experience, your current subjects and grades are saved using your browser\'s built-in Local Storage. This allows you to close the application and return without losing your data.',
    modalPoint3Title: '3. No Tracking or Analytics',
    modalPoint3Desc: 'We believe in absolute privacy. There are no tracking scripts, analytics, or behavioral monitoring embedded in this application.',
    modalPoint4Title: '4. Managing Your Data',
    modalPoint4Desc: 'Since your information is stored on your own device, you have complete control over it. You can permanently delete your data at any time by clearing your browser\'s cache, cookies, or site data.',
    reportTitle: 'GradeMaster Report',
    reportSubjects: 'Subjects',
    reportResults: 'Results',
    reportTotalObtained: 'Total Marks Obtained',
    reportTotalMaximum: 'Total Maximum Marks',
    reportGrade: 'Grade',
    reportStatus: 'Status',
    reportStatusNa: 'N/A',
    defaultSubMath: 'Mathematics',
    defaultSubScience: 'Science',
    defaultSubEnglish: 'English'
  },
  es: {
    appTitle: 'GradeMaster',
    subjectsHeading: 'Asignaturas',
    colSubjectName: 'Nombre de Asignatura',
    colObtained: 'Obtenido',
    colTotal: 'Total',
    placeholderSubject: 'ej. Matemáticas',
    removeSubject: 'Eliminar Asignatura',
    errorExceed: 'Las notas no pueden exceder el total',
    addSubject: 'Añadir Asignatura',
    reportCard: 'Boletín de Notas',
    percentage: 'Porcentaje',
    statusPass: 'APROBADO',
    statusFail: 'REPROBADO',
    statusCheckErrors: 'VERIFICAR ERRORES',
    statusEnterMarks: 'INGRESAR NOTAS',
    btnTextReport: 'Descargar Informe Texto',
    btnImageResult: 'Descargar Imagen',
    rightsReserved: 'Todos los derechos reservados.',
    securityPrivacy: 'Privacidad y Seguridad',
    understood: 'Entendido',
    modalPoint1Title: '1. Proceso Local Exclusivo',
    modalPoint1Desc: 'GradeMaster es una aplicación del lado del cliente. Todos los cálculos se realizan en su navegador de forma local. No enviamos sus datos de entrada a ningún servidor externo.',
    modalPoint2Title: '2. Persistencia de Datos',
    modalPoint2Desc: 'Para ofrecer una experiencia fluida, sus asignaturas y calificaciones se guardan localmente en su navegador para evitar la pérdida de los mismos tras cerrar la aplicación.',
    modalPoint3Title: '3. Sin Rastreo ni Analíticas',
    modalPoint3Desc: 'Creemos en la privacidad absoluta. Esta aplicación no cuenta con rastreadores, ni monitorización de su comportamiento en la página en general.',
    modalPoint4Title: '4. Control de sus Datos',
    modalPoint4Desc: 'Usted tiene control total sobre sus datos de rendimiento, si lo desea, se pueden eliminar de forma permanente al borrar la caché de datos de su navegador en las configuraciones.',
    reportTitle: 'Informe de GradeMaster',
    reportSubjects: 'Asignaturas',
    reportResults: 'Resultados',
    reportTotalObtained: 'Puntuación Total Obtenida',
    reportTotalMaximum: 'Puntuación Máxima Total',
    reportGrade: 'Calificación',
    reportStatus: 'Estado',
    reportStatusNa: 'N/D',
    defaultSubMath: 'Matemáticas',
    defaultSubScience: 'Ciencias',
    defaultSubEnglish: 'Inglés'
  },
  fr: {
    appTitle: 'GradeMaster',
    subjectsHeading: 'Matières',
    colSubjectName: 'Nom de la matière',
    colObtained: 'Obtenu',
    colTotal: 'Total',
    placeholderSubject: 'ex. Mathématiques',
    removeSubject: 'Supprimer',
    errorExceed: 'Les notes ne peuvent pas dépasser le total',
    addSubject: 'Ajouter une matière',
    reportCard: 'Bulletin de notes',
    percentage: 'Pourcentage',
    statusPass: 'RÉUSSI',
    statusFail: 'ÉCHEC',
    statusCheckErrors: 'VÉRIFIER LES ERREURS',
    statusEnterMarks: 'SAISIR LES NOTES',
    btnTextReport: 'Télécharger le rapport texte',
    btnImageResult: 'Télécharger l\'image',
    rightsReserved: 'Tous droits réservés.',
    securityPrivacy: 'Sécurité et confidentialité',
    understood: 'Compris',
    modalPoint1Title: '1. Traitement local uniquement',
    modalPoint1Desc: 'GradeMaster est une application travaillant via client. Tous les calculs s\'effectuent directement dans votre navigateur web de façon locales, sans utiliser de connexions intermédiaires.',
    modalPoint2Title: '2. Persistance des données',
    modalPoint2Desc: 'Afin d\'offrir une expérience fluide, vos matières et notes sont sauvegardées dans le stockage de votre navigateur. Vous pouvez ainsi fermer l\'application et revenir sans les perdre ou altérer leur progression.',
    modalPoint3Title: '3. Aucun suivi ou analyse',
    modalPoint3Desc: 'Nous croyons en une confidentialité absolue. L\'application n\'intègre aucun script d\'analyse, cookies tiers, analytiques personnalisées ou de comportements publicitaires.',
    modalPoint4Title: '4. Gestion de vos données',
    modalPoint4Desc: 'Étant donné que les informations sont stockées sur votre appareil et que la plateforme n’exige pas la création d’un compte personnel, il suffit d’effacer le cache pour vous débarrasser des informations saisies.',
    reportTitle: 'Rapport GradeMaster',
    reportSubjects: 'Matières',
    reportResults: 'Résultats',
    reportTotalObtained: 'Notes Totales Obtenues',
    reportTotalMaximum: 'Notes Totales Maximum',
    reportGrade: 'Note',
    reportStatus: 'Statut',
    reportStatusNa: 'N/A',
    defaultSubMath: 'Mathématiques',
    defaultSubScience: 'Sciences',
    defaultSubEnglish: 'Anglais'
  },
  ur: {
    appTitle: 'گریڈ ماسٹر',
    subjectsHeading: 'مضامین',
    colSubjectName: 'مضمون کا نام',
    colObtained: 'حاصل کردہ',
    colTotal: 'کل',
    placeholderSubject: 'مثال کے طور پر ریاضی',
    removeSubject: 'مضمون ہٹائیں',
    errorExceed: 'حاصل کردہ نمبر کل نمبروں سے زیادہ نہیں ہو سکتے',
    addSubject: 'مضمون شامل کریں',
    reportCard: 'رپورٹ کارڈ',
    percentage: 'فیصد',
    statusPass: 'پاس',
    statusFail: 'فیل',
    statusCheckErrors: 'غلطیاں چیک کریں',
    statusEnterMarks: 'نمبر درج کریں',
    btnTextReport: 'ٹیکسٹ رپورٹ ڈاؤن لوڈ کریں',
    btnImageResult: 'نتیجہ کی تصویر ڈاؤن لوڈ کریں',
    rightsReserved: 'جملہ حقوق محفوظ ہیں۔',
    securityPrivacy: 'سیکیورٹی اور رازداری',
    understood: 'سمجھ گیا',
    modalPoint1Title: '1. صرف مقامی پروسیسنگ',
    modalPoint1Desc: 'GradeMaster ایک کلائنٹ سائیڈ ایپلی کیشن ہے۔ تمام حسابات اور منطق براہ راست آپ کے ویب براؤزر میں ہوتی ہے۔ ہم آپ کے درجات، مضامین کے نام، یا کوئی اور ان پٹ ڈیٹا کسی بیرونی سرور پر منتقل نہیں کرتے ہیں۔',
    modalPoint2Title: '2. ڈیٹا کی برقراری',
    modalPoint2Desc: 'ایک ہموار تجربہ فراہم کرنے کے لیے، آپ کے موجودہ مضامین اور درجات آپ کے براؤزر کے بلٹ ان لوکل اسٹوریج کا استعمال کرتے ہوئے محفوظ کیے جاتے ہیں۔ یہ آپ کو ایپلی کیشن بند کرنے اور اپنا ڈیٹا کھوئے بغیر واپس آنے کی اجازت دیتا ہے۔',
    modalPoint3Title: '3. کوئی ٹریکنگ یا تجزیات نہیں',
    modalPoint3Desc: 'ہم مکمل رازداری پر یقین رکھتے ہیں۔ اس ایپلی کیشن میں کوئی ٹریکنگ اسکرپٹ، تجزیات، یا رویے کی نگرانی شامل نہیں ہے۔',
    modalPoint4Title: '4. اپنے ڈیٹا کا انتظام کرنا',
    modalPoint4Desc: 'چونکہ آپ کی معلومات آپ کے اپنے آلے پر محفوظ ہیں، اس لیے آپ کا اس پر مکمل کنٹرول ہے۔ آپ اپنے براؤزر کی کیشے، کوکیز یا سائٹ کے ڈیٹا کو صاف کر کے کسی بھی وقت اپنا ڈیٹا مستقل طور پر حذف کر سکتے ہیں۔',
    reportTitle: 'GradeMaster رپورٹ',
    reportSubjects: 'مضامین',
    reportResults: 'نتائج',
    reportTotalObtained: 'کل حاصل کردہ نمبر',
    reportTotalMaximum: 'کل زیادہ سے زیادہ نمبر',
    reportGrade: 'گریڈ',
    reportStatus: 'حیثیت',
    reportStatusNa: 'غیر دستیاب',
    defaultSubMath: 'ریاضی',
    defaultSubScience: 'سائنس',
    defaultSubEnglish: 'انگریزی'
  }
};

type Language = 'en' | 'es' | 'fr' | 'ur';

const getLetterAndStatus = (percentage: number) => {
  if (isNaN(percentage)) return { grade: '-', status: '-' };
  if (percentage >= 90) return { grade: 'A+', status: 'Pass' };
  if (percentage >= 80) return { grade: 'A', status: 'Pass' };
  if (percentage >= 70) return { grade: 'B', status: 'Pass' };
  if (percentage >= 60) return { grade: 'C', status: 'Pass' };
  if (percentage >= 50) return { grade: 'D', status: 'Pass' };
  if (percentage >= 40) return { grade: 'E', status: 'Pass' };
  return { grade: 'F', status: 'Fail' };
};

const generateId = () => Math.random().toString(36).substr(2, 9);

export default function App() {
  const resultCardRef = useRef<HTMLDivElement>(null);

  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('gradeMasterLang') as Language;
        if (saved && TRANSLATIONS[saved]) return saved;
      } catch (e) {}
    }
    return 'en';
  });

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    try {
      const saved = localStorage.getItem('gradeMasterSubjects');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      // ignore JSON parse errors
    }
    
    // We don't have access to 'lang' during initialization if we define it here, but we moved 'lang' up.
    // Actually, 'lang' is accessible because we moved its declaration above.
    const initialLang = typeof window !== 'undefined' ? (localStorage.getItem('gradeMasterLang') || 'en') as Language : 'en';
    const initLangSafe = TRANSLATIONS[initialLang] ? initialLang : 'en';

    return [
      { id: generateId(), name: TRANSLATIONS[initLangSafe].defaultSubMath, marksObtained: '', totalMarks: '100' },
      { id: generateId(), name: TRANSLATIONS[initLangSafe].defaultSubScience, marksObtained: '', totalMarks: '100' },
      { id: generateId(), name: TRANSLATIONS[initLangSafe].defaultSubEnglish, marksObtained: '', totalMarks: '100' },
    ];
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('gradeMasterDarkMode');
        if (saved !== null) return JSON.parse(saved);
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
      } catch (e) {}
    }
    return false;
  });

  const [langOpen, setLangOpen] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('gradeMasterSubjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('gradeMasterDarkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    setSubjects(prev => prev.map(sub => {
      let isDefaultMath = false;
      let isDefaultScience = false;
      let isDefaultEnglish = false;
      
      const langs = Object.keys(TRANSLATIONS) as Language[];
      for (const key of langs) {
        if (sub.name === TRANSLATIONS[key].defaultSubMath) isDefaultMath = true;
        if (sub.name === TRANSLATIONS[key].defaultSubScience) isDefaultScience = true;
        if (sub.name === TRANSLATIONS[key].defaultSubEnglish) isDefaultEnglish = true;
      }
      
      if (isDefaultMath) return { ...sub, name: TRANSLATIONS[lang].defaultSubMath };
      if (isDefaultScience) return { ...sub, name: TRANSLATIONS[lang].defaultSubScience };
      if (isDefaultEnglish) return { ...sub, name: TRANSLATIONS[lang].defaultSubEnglish };
      
      return sub;
    }));
    
    localStorage.setItem('gradeMasterLang', lang);
  }, [lang]);

  const t = TRANSLATIONS[lang];

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { id: generateId(), name: '', marksObtained: '', totalMarks: '100' },
    ]);
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter((sub) => sub.id !== id));
  };

  const updateSubject = (id: string, field: keyof Subject, value: string) => {
    setSubjects(
      subjects.map((sub) =>
        sub.id === id ? { ...sub, [field]: value } : sub
      )
    );
  };

  const { totalObtained, totalMax, percentage, grade, status, hasErrors } = useMemo(() => {
    let obtained = 0;
    let max = 0;
    let errors = false;
    
    subjects.forEach((sub) => {
      const o = parseFloat(sub.marksObtained);
      const m = parseFloat(sub.totalMarks);
      if (!isNaN(o) && !isNaN(m)) {
        if (o > m) {
          errors = true;
        } else {
          obtained += o;
          max += m;
        }
      }
    });

    const perc = max > 0 && !errors ? (obtained / max) * 100 : NaN;
    const { grade: g, status: s } = getLetterAndStatus(perc);

    return {
      totalObtained: obtained,
      totalMax: max,
      percentage: perc,
      grade: errors ? '-' : g,
      status: errors ? '-' : s,
      hasErrors: errors
    };
  }, [subjects]);

  const handleDownloadImage = async () => {
    if (!resultCardRef.current || isNaN(percentage) || hasErrors) return;
    
    try {
      const dataUrl = await toPng(resultCardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `grade_result_${new Date().toISOString().split('T')[0]}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to download image', err);
    }
  };

  const handleDownloadReport = () => {
    if (isNaN(percentage) || hasErrors) return;

    let content = `${t.reportTitle}\n`;
    content += `===================\n\n`;
    
    content += `${t.reportSubjects}:\n`;
    subjects.forEach((sub, index) => {
      const name = sub.name || `${t.colSubjectName} ${index + 1}`;
      const obtained = sub.marksObtained || '0';
      const total = sub.totalMarks || '0';
      content += `${index + 1}. ${name}: ${obtained} / ${total}\n`;
    });
    
    content += `\n${t.reportResults}:\n`;
    content += `${t.reportTotalObtained}: ${totalObtained}\n`;
    content += `${t.reportTotalMaximum}: ${totalMax}\n`;
    content += `${t.percentage}: ${isNaN(percentage) ? '-' : percentage.toFixed(2)}%\n`;
    content += `${t.reportGrade}: ${grade}\n`;
    content += `${t.reportStatus}: ${status === '-' ? t.reportStatusNa : (status === 'Pass' ? t.statusPass : t.statusFail)}\n`;
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grade_report_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div dir={lang === 'ur' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#ECF0F1] dark:bg-gray-900 text-[#2C3E50] dark:text-gray-100 font-sans flex flex-col pt-6 sm:pt-10 items-center transition-colors duration-300">
      
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-5xl flex items-center justify-between mb-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-12 sm:h-12">
              <path d="M24 6L4 16L24 26L44 16L24 6Z" fill="#3498DB"/>
              <path d="M10 21V33C10 33 16 39 24 39C32 39 38 33 38 33V21" stroke="#3498DB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 16V30" stroke="#3498DB" strokeWidth="4" strokeLinecap="round"/>
              <rect x="18" y="24" width="4" height="10" fill="#1ABC9C"/>
              <rect x="24" y="20" width="4" height="14" fill="#1ABC9C"/>
              <rect x="30" y="14" width="4" height="20" fill="#1ABC9C"/>
            </svg>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#2C3E50] dark:text-white">{t.appTitle}</h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <button 
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 p-2 sm:p-2 sm:px-3 rounded-full sm:rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3498DB]"
              aria-label="Select language"
            >
              <Globe className="w-5 h-5" />
              <span className="hidden sm:inline-block text-sm font-medium ml-1">
                {lang === 'en' ? 'English' : lang === 'es' ? 'Español' : lang === 'fr' ? 'Français' : 'اردو'}
              </span>
              <ChevronDown className="hidden sm:inline-block w-4 h-4 text-gray-400" />
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute ${lang === 'ur' ? 'left-0' : 'right-0'} mt-2 w-36 sm:w-40 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden z-20`}
                >
                  {(['en', 'es', 'fr', 'ur'] as Language[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className={`w-full ${lang === 'ur' ? 'text-right' : 'text-left'} px-4 py-2.5 text-sm font-medium transition-colors ${
                        lang === l 
                          ? 'bg-[#1ABC9C]/10 text-[#1ABC9C] dark:bg-[#1ABC9C]/20' 
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      {l === 'en' ? 'English' : l === 'es' ? 'Español' : l === 'fr' ? 'Français' : 'اردو'}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 sm:p-2.5 rounded-full bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3498DB]"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="w-full max-w-5xl px-4 sm:px-6 lg:px-8 mb-auto flex flex-col lg:flex-row gap-8">
        
        {/* Left Column: Subjects Input */}
        <motion.section 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex-1 bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 p-5 sm:p-8 transition-colors duration-300"
        >
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#2C3E50] dark:text-white flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-[#3498DB]" />
              {t.subjectsHeading}
            </h2>
          </div>

          <div className="space-y-5 sm:space-y-4 mb-8">
            <div className="hidden md:flex gap-4 px-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              <div className="flex-1">{t.colSubjectName}</div>
              <div className="w-64 grid grid-cols-2 gap-4">
                <div>{t.colObtained}</div>
                <div>{t.colTotal}</div>
              </div>
              <div className="w-12"></div>
            </div>

            <AnimatePresence initial={false}>
              {subjects.map((subject, index) => {
                const o = parseFloat(subject.marksObtained);
                const m = parseFloat(subject.totalMarks);
                const isError = !isNaN(o) && !isNaN(m) && o > m;

                return (
                  <motion.div 
                    key={subject.id} 
                    initial={{ opacity: 0, height: 0, scale: 0.95 }}
                    animate={{ opacity: 1, height: 'auto', scale: 1 }}
                    exit={{ opacity: 0, height: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className={`relative flex flex-col md:flex-row gap-4 items-start md:items-center p-5 md:p-2 rounded-2xl md:rounded-lg border md:border-0 group transition-colors ${
                      isError 
                        ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 md:mb-6' 
                        : 'bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 md:bg-transparent md:dark:bg-transparent md:mb-0'
                    }`}
                  >
                    <div className="w-full md:flex-1">
                      <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 md:hidden">{t.colSubjectName}</label>
                      <input
                        type="text"
                        dir="auto"
                        placeholder={t.placeholderSubject}
                        value={subject.name}
                        onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                        className={`w-full px-4 py-3.5 md:py-2.5 text-base md:text-sm bg-white dark:bg-gray-900 border rounded-xl md:rounded-lg focus:outline-none focus:ring-2 transition-all text-[#2C3E50] dark:text-white font-medium placeholder-gray-400 dark:placeholder-gray-500 shadow-sm md:shadow-none ${
                          isError 
                            ? 'border-red-300 dark:border-red-700 focus:ring-red-400' 
                            : 'border-gray-200 dark:border-gray-600 focus:ring-[#1ABC9C]'
                        }`}
                      />
                    </div>
                    
                    <div className="w-full md:w-64 flex sm:grid sm:grid-cols-2 gap-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 md:hidden">{t.colObtained}</label>
                        <input
                          type="number"
                          dir="ltr"
                          min="0"
                          step="any"
                          placeholder="0"
                          value={subject.marksObtained}
                          onChange={(e) => updateSubject(subject.id, 'marksObtained', e.target.value)}
                          className={`w-full px-4 py-3.5 md:py-2.5 text-base md:text-sm bg-white dark:bg-gray-900 border rounded-xl md:rounded-lg focus:outline-none focus:ring-2 transition-all text-[#2C3E50] dark:text-white font-semibold shadow-sm md:shadow-none ${
                            isError 
                              ? 'border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 focus:ring-red-400' 
                              : 'border-gray-200 dark:border-gray-600 focus:ring-[#1ABC9C]'
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 md:hidden">{t.colTotal}</label>
                        <input
                          type="number"
                          dir="ltr"
                          min="1"
                          placeholder="100"
                          value={subject.totalMarks}
                          onChange={(e) => updateSubject(subject.id, 'totalMarks', e.target.value)}
                          className={`w-full px-4 py-3.5 md:py-2.5 text-base md:text-sm bg-white dark:bg-gray-900 border rounded-xl md:rounded-lg focus:outline-none focus:ring-2 transition-all text-gray-600 dark:text-gray-300 font-medium shadow-sm md:shadow-none ${
                            isError 
                              ? 'border-red-300 dark:border-red-700 focus:ring-red-400' 
                              : 'border-gray-200 dark:border-gray-600 focus:ring-[#3498DB]'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="w-full md:w-12 flex justify-end md:justify-center mt-2 md:mt-0">
                      <button
                        onClick={() => removeSubject(subject.id)}
                        className="w-full md:w-auto p-3.5 md:p-2.5 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl md:rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 opacity-100 md:opacity-50 md:group-hover:opacity-100 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 border md:border-0 border-gray-200 dark:border-gray-700 md:border-transparent bg-white dark:bg-gray-800 md:bg-transparent"
                        disabled={subjects.length <= 1}
                        aria-label={t.removeSubject}
                        title={t.removeSubject}
                      >
                        <Trash2 className="w-5 h-5" />
                        <span className="md:hidden text-sm font-semibold">{t.removeSubject}</span>
                      </button>
                    </div>
                    
                    {isError && (
                      <div className="w-full flex items-center gap-1.5 text-sm md:text-xs font-medium text-red-500 dark:text-red-400 mt-2 md:mt-0 md:absolute md:-bottom-5 md:left-2">
                        <AlertCircle className="w-4 h-4 md:w-3.5 md:h-3.5 flex-shrink-0" />
                        {t.errorExceed}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={addSubject}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 sm:py-3 bg-[#ECF0F1] dark:bg-gray-700 hover:bg-[#dfe6e8] dark:hover:bg-gray-600 text-[#2C3E50] dark:text-white font-semibold rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#2C3E50] focus:ring-offset-2 dark:focus:ring-offset-gray-800 text-base"
          >
            <Plus className="w-5 h-5" />
            {t.addSubject}
          </motion.button>
        </motion.section>

        {/* Right Column: Results Dashboard */}
        <motion.section 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full lg:w-80 lg:min-w-[320px] flex flex-col gap-6"
        >
          <div 
            ref={resultCardRef} 
            className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 sm:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden bg-gradient-to-b from-white dark:from-gray-800 to-gray-50 dark:to-gray-900 transition-colors duration-300 ${darkMode ? 'dark' : ''}`}
          >
            {/* Visual background decoration */}
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <BarChart3 className="w-32 h-32" />
            </div>

            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2 relative z-10">{t.reportCard}</h3>
            
            <div className="relative z-10 flex items-baseline justify-center gap-1 mb-8">
              <span className={`text-7xl font-bold tracking-tighter drop-shadow-sm ${hasErrors ? 'text-gray-300 dark:text-gray-600' : status === 'Pass' ? 'text-[#1ABC9C]' : status === 'Fail' ? 'text-red-500' : 'text-[#2C3E50] dark:text-white'}`}>
                {grade}
              </span>
            </div>

            <div className="w-full flex justify-between items-center py-4 border-t border-gray-200 dark:border-gray-700 border-b relative z-10">
              <span className="text-gray-500 dark:text-gray-400 font-semibold text-sm">{t.percentage}</span>
              <span className={`text-2xl font-bold ${hasErrors ? 'text-gray-300 dark:text-gray-600' : 'text-[#2C3E50] dark:text-white'}`}>
                {isNaN(percentage) || hasErrors ? '-' : `${percentage.toFixed(1)}%`}
              </span>
            </div>

            <div className="w-full py-4 relative z-10 flex flex-col gap-3">
              <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900/50 px-3 py-2 rounded-lg">
                <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">{t.colObtained}</span>
                <span className={`font-bold text-lg ${hasErrors ? 'text-gray-300 dark:text-gray-600' : 'text-[#2C3E50] dark:text-white'}`}>{hasErrors ? '-' : totalObtained}</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900/50 px-3 py-2 rounded-lg">
                <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">{t.colTotal}</span>
                <span className={`font-bold text-lg ${hasErrors ? 'text-gray-300 dark:text-gray-600' : 'text-gray-500 dark:text-gray-400'}`}>{hasErrors ? '-' : totalMax}</span>
              </div>
            </div>

            <motion.div 
              key={status + (hasErrors ? 'error' : '')}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`mt-2 w-full py-3.5 rounded-xl font-bold text-lg relative z-10 shadow-sm border ${
                hasErrors ? 'bg-red-50 dark:bg-red-900/20 text-red-500 border-red-100 dark:border-red-800/30' :
                status === 'Pass' ? 'bg-[#1ABC9C]/10 dark:bg-[#1ABC9C]/20 text-[#1ABC9C] border-[#1ABC9C]/20' : 
                status === 'Fail' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-800/30' : 
                'bg-gray-100 dark:bg-gray-700 text-gray-400 border-gray-200 dark:border-gray-600'
              }`}
            >
              {hasErrors ? t.statusCheckErrors : status === '-' ? t.statusEnterMarks : (status === 'Pass' ? t.statusPass : t.statusFail)}
            </motion.div>
          </div>
          
          <div className="flex flex-col gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadReport}
              disabled={isNaN(percentage) || hasErrors}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#2C3E50] dark:bg-gray-700 hover:bg-[#1a252f] dark:hover:bg-gray-600 text-white font-semibold rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#2C3E50] focus:ring-offset-2 dark:focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              <FileText className="w-5 h-5" />
              {t.btnTextReport}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadImage}
              disabled={isNaN(percentage) || hasErrors}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-[#3498DB] border-2 border-[#3498DB] dark:border-[#3498DB]/80 font-semibold rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#3498DB] focus:ring-offset-2 dark:focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed disabled:border-gray-300 dark:disabled:border-gray-600 disabled:text-gray-400 dark:disabled:text-gray-500 shadow-md"
            >
              <Download className="w-5 h-5" />
              {t.btnImageResult}
            </motion.button>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-4xl px-4 mt-12 pb-6 flex flex-col items-center text-center"
      >
        <div className="w-24 h-px bg-gray-300 dark:bg-gray-700 mb-6 transition-colors duration-300"></div>
        <p className="text-gray-500 dark:text-gray-400 font-medium text-sm transition-colors duration-300">
          &copy; {new Date().getFullYear()} Ashna Amir. {t.rightsReserved}
        </p>
        <button 
          onClick={() => setShowPrivacyModal(true)}
          className="mt-4 flex items-center justify-center gap-1.5 text-gray-400 hover:text-[#3498DB] dark:hover:text-[#3498DB] transition-colors text-sm font-medium"
        >
          <ShieldCheck className="w-4 h-4" />
          {t.securityPrivacy}
        </button>
      </motion.footer>

      {/* Security and Privacy Modal */}
      <AnimatePresence>
        {showPrivacyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPrivacyModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden z-10 flex flex-col max-h-[85vh]"
            >
              <div className="flex items-center justify-between p-5 sm:p-6 border-b border-gray-100 dark:border-gray-700">
                <h2 className="text-xl font-bold flex items-center gap-2 text-[#2C3E50] dark:text-white">
                  <ShieldCheck className="w-6 h-6 text-[#1ABC9C]" />
                  {t.securityPrivacy}
                </h2>
                <button 
                  onClick={() => setShowPrivacyModal(false)}
                  className="p-2 -mr-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                <div className="space-y-2">
                  <h3 className="font-semibold text-[#2C3E50] dark:text-white text-base">{t.modalPoint1Title}</h3>
                  <p>{t.modalPoint1Desc}</p>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-[#2C3E50] dark:text-white text-base">{t.modalPoint2Title}</h3>
                  <p dangerouslySetInnerHTML={{ __html: t.modalPoint2Desc }}></p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold text-[#2C3E50] dark:text-white text-base">{t.modalPoint3Title}</h3>
                  <p>{t.modalPoint3Desc}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold text-[#2C3E50] dark:text-white text-base">{t.modalPoint4Title}</h3>
                  <p>{t.modalPoint4Desc}</p>
                </div>
              </div>
              
              <div className="p-5 sm:p-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700 flex justify-end">
                <button 
                  onClick={() => setShowPrivacyModal(false)}
                  className="px-6 py-2.5 bg-[#2C3E50] dark:bg-gray-700 hover:bg-[#1a252f] dark:hover:bg-gray-600 text-white font-medium rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2C3E50] dark:focus:ring-offset-gray-800"
                >
                  {t.understood}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
