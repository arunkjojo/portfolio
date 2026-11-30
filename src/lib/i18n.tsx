import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export type Language = 'en' | 'hi' | 'de' | 'es' | 'ar'

export interface TranslationSchema {
  nav: {
    home: string
    about: string
    experience: string
    projects: string
    skills: string
    certifications: string
    contact: string
    education: string
  }
  hero: { title: string; bio: string; downloadCv: string; contactInfo: string }
  experience: { title: string; at: string }
  projects: {
    title: string
    problem: string
    architecture: string
    outcome: string
    stack: string
    viewSource: string
  }
  skills: { title: string }
  certifications: {
    title: string
    headers: { name: string; issuer: string; date: string }
    pursuing: string
  }
  education: { title: string }
  redirect: {
    redirecting: string
    fallback: string
    linksTitle: string
    linksDesc: string
    resume: string
    whatsapp: string
    backHome: string
  }
  whatsapp: { countdown: string; cancel: string; message: string }
  about: {
    kicker: string
    title: string
    backHome: string
    contactMe: string
    capabilitiesTitle: string
    snapshotTitle: string
    portraitAlt: string
  }
  contact: {
    title: string
    website: string
    email: string
    phone: string
    location: string
    locationVal: string
  }
}

const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: { home: 'Home', about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', certifications: 'Certifications', contact: 'Contact', education: 'Education' },
    hero: {
      title: 'Arun Jojo',
      bio: 'Senior DevOps Engineer with 1+ year of dedicated DevOps, Cloud Infrastructure and Release Engineering experience, backed by 5+ years of enterprise full-stack software engineering. I automate CI/CD and GitOps pipelines, Kubernetes/K3s platforms and Terraform-managed infrastructure across Azure, AWS and self-managed Linux VPS environments.',
      downloadCv: 'Download CV',
      contactInfo: 'Contact Info'
    },
    experience: { title: 'Work Experience', at: 'at' },
    projects: {
      title: 'Projects',
      problem: 'Problem',
      architecture: 'Architecture Flow',
      outcome: 'Outcome',
      stack: 'Stack',
      viewSource: 'View on GitHub'
    },
    skills: { title: 'Skills Portfolio' },
    certifications: {
      title: 'Certifications',
      headers: { name: 'Credential Name', issuer: 'Issuer', date: 'Date' },
      pursuing: 'Pursuing'
    },
    education: { title: 'Education' },
    redirect: {
      redirecting: 'Redirecting to',
      fallback: 'Not redirected automatically? Continue',
      linksTitle: 'Find me here',
      linksDesc: 'Pick where you\'d like to connect.',
      resume: 'Resume',
      whatsapp: 'Connect on WhatsApp',
      backHome: 'Back to home'
    },
    whatsapp: {
      countdown: 'Opening WhatsApp in {s}s…',
      cancel: 'Cancel',
      message: 'Hi Arun, I visited your portfolio and would like to connect.'
    },
    about: {
      kicker: 'Professional Summary',
      title: 'About Arun Jojo',
      backHome: 'Back to Home',
      contactMe: 'Contact Me',
      capabilitiesTitle: 'Core Capabilities',
      snapshotTitle: 'Profile Snapshot',
      portraitAlt: 'Arun Jojo portrait'
    },
    contact: {
      title: 'Contact Information',
      website: 'LinkedIn',
      email: 'Email',
      phone: 'WhatsApp',
      location: 'Location',
      locationVal: 'Ernakulam, Kerala, India'
    }
  },
  hi: {
    nav: { home: 'होम', about: 'बारे में', experience: 'अनुभव', projects: 'परियोजनाएं', skills: 'कौशल', certifications: 'प्रमाणपत्र', contact: 'संपर्क', education: 'शिक्षा' },
    hero: {
      title: 'अरुण जोजो',
      bio: '1+ वर्ष के समर्पित DevOps, क्लाउड इन्फ्रास्ट्रक्चर और रिलीज़ इंजीनियरिंग अनुभव वाला सीनियर DevOps इंजीनियर, जिसे 5+ वर्षों की एंटरप्राइज़ फुल-स्टैक सॉफ्टवेयर इंजीनियरिंग का आधार प्राप्त है। मैं Azure, AWS और स्वयं-प्रबंधित Linux VPS पर CI/CD और GitOps पाइपलाइन, Kubernetes/K3s प्लेटफ़ॉर्म और Terraform-प्रबंधित इन्फ्रास्ट्रक्चर को स्वचालित करता हूं।',
      downloadCv: 'सीवी डाउनलोड करें',
      contactInfo: 'संपर्क जानकारी'
    },
    experience: { title: 'कार्य अनुभव', at: 'पर' },
    projects: {
      title: 'परियोजनाएं',
      problem: 'समस्या',
      architecture: 'आर्किटेक्चर प्रवाह',
      outcome: 'परिणाम',
      stack: 'स्टैक',
      viewSource: 'GitHub पर देखें'
    },
    skills: { title: 'कौशल पोर्टफोलियो' },
    certifications: {
      title: 'प्रमाणपत्र',
      headers: { name: 'प्रमाणपत्र नाम', issuer: 'जारीकर्ता', date: 'दिनांक' },
      pursuing: 'जारी'
    },
    education: { title: 'शिक्षा' },
    redirect: {
      redirecting: 'रीडायरेक्ट हो रहा है',
      fallback: 'अपने आप रीडायरेक्ट नहीं हुआ? आगे बढ़ें',
      linksTitle: 'मुझसे यहाँ जुड़ें',
      linksDesc: 'चुनें कि आप कहाँ जुड़ना चाहते हैं।',
      resume: 'रिज़्यूमे',
      whatsapp: 'WhatsApp पर जुड़ें',
      backHome: 'होम पर वापस जाएं'
    },
    whatsapp: {
      countdown: '{s} सेकंड में WhatsApp खुल रहा है…',
      cancel: 'रद्द करें',
      message: 'नमस्ते अरुण, मैंने आपका पोर्टफोलियो देखा और आपसे जुड़ना चाहता/चाहती हूं।'
    },
    about: {
      kicker: 'पेशेवर सारांश',
      title: 'अरुण जोजो के बारे में',
      backHome: 'होम पर वापस जाएं',
      contactMe: 'संपर्क करें',
      capabilitiesTitle: 'मुख्य क्षमताएं',
      snapshotTitle: 'प्रोफ़ाइल झलक',
      portraitAlt: 'अरुण जोजो का चित्र'
    },
    contact: {
      title: 'संपर्क सूत्र',
      website: 'लिंक्डइन वेबसाइट',
      email: 'ईमेल',
      phone: 'वॉट्सऐप',
      location: 'स्थान',
      locationVal: 'एर्नाकुलम, केरल, भारत'
    }
  },
  de: {
    nav: { home: 'Startseite', about: 'Über mich', experience: 'Erfahrung', projects: 'Projekte', skills: 'Fähigkeiten', certifications: 'Zertifikate', contact: 'Kontakt', education: 'Ausbildung' },
    hero: {
      title: 'Arun Jojo',
      bio: 'Senior DevOps Engineer mit über 1 Jahr dediziertem DevOps-, Cloud-Infrastruktur- und Release-Engineering-Erfahrung, gestützt auf über 5 Jahre Enterprise-Full-Stack-Softwareentwicklung. Ich automatisiere CI/CD- und GitOps-Pipelines, Kubernetes/K3s-Plattformen und per Terraform verwaltete Infrastruktur auf Azure, AWS und selbstverwalteten Linux-VPS.',
      downloadCv: 'Lebenslauf herunterladen',
      contactInfo: 'Kontaktinfo'
    },
    experience: { title: 'Berufserfahrung', at: 'bei' },
    projects: {
      title: 'Projekte',
      problem: 'Problem',
      architecture: 'Architekturfluss',
      outcome: 'Ergebnis',
      stack: 'Stack',
      viewSource: 'Auf GitHub ansehen'
    },
    skills: { title: 'Fähigkeiten-Portfolio' },
    certifications: {
      title: 'Zertifizierungen',
      headers: { name: 'Name der Zertifizierung', issuer: 'Aussteller', date: 'Datum' },
      pursuing: 'In Vorbereitung'
    },
    education: { title: 'Ausbildung' },
    redirect: {
      redirecting: 'Weiterleitung zu',
      fallback: 'Keine automatische Weiterleitung? Weiter',
      linksTitle: 'Hier finden Sie mich',
      linksDesc: 'Wählen Sie, wo Sie sich vernetzen möchten.',
      resume: 'Lebenslauf',
      whatsapp: 'Auf WhatsApp verbinden',
      backHome: 'Zurück zur Startseite'
    },
    whatsapp: {
      countdown: 'WhatsApp öffnet sich in {s} s…',
      cancel: 'Abbrechen',
      message: 'Hallo Arun, ich habe dein Portfolio gesehen und würde mich gern vernetzen.'
    },
    about: {
      kicker: 'Berufliche Zusammenfassung',
      title: 'Über Arun Jojo',
      backHome: 'Zurück zur Startseite',
      contactMe: 'Kontakt',
      capabilitiesTitle: 'Kernkompetenzen',
      snapshotTitle: 'Profil auf einen Blick',
      portraitAlt: 'Porträt von Arun Jojo'
    },
    contact: {
      title: 'Kontaktinformationen',
      website: 'LinkedIn-Website',
      email: 'E-Mail',
      phone: 'WhatsApp',
      location: 'Standort',
      locationVal: 'Ernakulam, Kerala, Indien'
    }
  },
  es: {
    nav: { home: 'Inicio', about: 'Acerca de', experience: 'Experiencia', projects: 'Proyectos', skills: 'Habilidades', certifications: 'Certificaciones', contact: 'Contacto', education: 'Educación' },
    hero: {
      title: 'Arun Jojo',
      bio: 'Ingeniero DevOps Senior con más de 1 año de experiencia dedicada en DevOps, infraestructura cloud e ingeniería de releases, respaldado por más de 5 años de ingeniería de software full-stack empresarial. Automatizo pipelines de CI/CD y GitOps, plataformas Kubernetes/K3s e infraestructura gestionada con Terraform en Azure, AWS y VPS Linux autogestionados.',
      downloadCv: 'Descargar CV',
      contactInfo: 'Información de Contacto'
    },
    experience: { title: 'Experiencia Laboral', at: 'en' },
    projects: {
      title: 'Proyectos',
      problem: 'Problema',
      architecture: 'Flujo de arquitectura',
      outcome: 'Resultado',
      stack: 'Stack',
      viewSource: 'Ver en GitHub'
    },
    skills: { title: 'Portafolio de Habilidades' },
    certifications: {
      title: 'Certificaciones',
      headers: { name: 'Nombre de la Certificación', issuer: 'Emisor', date: 'Fecha' },
      pursuing: 'En curso'
    },
    education: { title: 'Educación' },
    redirect: {
      redirecting: 'Redirigiendo a',
      fallback: '¿No se redirigió automáticamente? Continuar',
      linksTitle: 'Encuéntrame aquí',
      linksDesc: 'Elige dónde te gustaría conectar.',
      resume: 'Currículum',
      whatsapp: 'Conectar por WhatsApp',
      backHome: 'Volver al inicio'
    },
    whatsapp: {
      countdown: 'Abriendo WhatsApp en {s} s…',
      cancel: 'Cancelar',
      message: 'Hola Arun, visité tu portafolio y me gustaría conectar contigo.'
    },
    about: {
      kicker: 'Resumen Profesional',
      title: 'Sobre Arun Jojo',
      backHome: 'Volver al Inicio',
      contactMe: 'Contáctame',
      capabilitiesTitle: 'Capacidades Clave',
      snapshotTitle: 'Perfil en Resumen',
      portraitAlt: 'Retrato de Arun Jojo'
    },
    contact: {
      title: 'Información de Contacto',
      website: 'Sitio Web de LinkedIn',
      email: 'Correo Electrónico',
      phone: 'WhatsApp',
      location: 'Ubicación',
      locationVal: 'Ernakulam, Kerala, India'
    }
  },
  ar: {
    nav: { home: 'الرئيسية', about: 'عنّي', experience: 'الخبرة', projects: 'المشاريع', skills: 'المهارات', certifications: 'الشهادات', contact: 'الاتصال', education: 'التعليم' },
    hero: {
      title: 'أرون جوجو',
      bio: 'مهندس DevOps أول بخبرة متخصصة تزيد على سنة في DevOps والبنية التحتية السحابية وهندسة الإصدارات، تدعمها أكثر من 5 سنوات من هندسة البرمجيات المتكاملة للمؤسسات. أقوم بأتمتة خطوط CI/CD وGitOps ومنصات Kubernetes/K3s والبنية التحتية المُدارة عبر Terraform على Azure وAWS وخوادم Linux VPS ذاتية الإدارة.',
      downloadCv: 'تحميل السيرة الذاتية',
      contactInfo: 'معلومات الاتصال'
    },
    experience: { title: 'الخبرة المهنية', at: 'في' },
    projects: {
      title: 'المشاريع',
      problem: 'المشكلة',
      architecture: 'تدفق البنية',
      outcome: 'النتيجة',
      stack: 'التقنيات',
      viewSource: 'عرض على GitHub'
    },
    skills: { title: 'ملف المهارات' },
    certifications: {
      title: 'الشهادات المعتمدة',
      headers: { name: 'اسم الشهادة', issuer: 'الجهة المانحة', date: 'التاريخ' },
      pursuing: 'قيد التحضير'
    },
    education: { title: 'التعليم الأكاديمي' },
    redirect: {
      redirecting: 'جارٍ التحويل إلى',
      fallback: 'لم يتم التحويل تلقائيًا؟ تابع',
      linksTitle: 'تجدني هنا',
      linksDesc: 'اختر المكان الذي تود التواصل فيه.',
      resume: 'السيرة الذاتية',
      whatsapp: 'تواصل عبر واتساب',
      backHome: 'العودة إلى الرئيسية'
    },
    whatsapp: {
      countdown: 'سيتم فتح واتساب خلال {s} ث…',
      cancel: 'إلغاء',
      message: 'مرحبًا أرون، زرت معرض أعمالك وأود التواصل معك.'
    },
    about: {
      kicker: 'ملخص مهني',
      title: 'نبذة عن أرون جوجو',
      backHome: 'العودة إلى الرئيسية',
      contactMe: 'تواصل معي',
      capabilitiesTitle: 'القدرات الأساسية',
      snapshotTitle: 'لمحة عن الملف الشخصي',
      portraitAlt: 'صورة أرون جوجو'
    },
    contact: {
      title: 'معلومات الاتصال المباشر',
      website: 'موقع لينكد إن',
      email: 'البريد الإلكتروني',
      phone: 'واتساب',
      location: 'الموقع الجغرافي',
      locationVal: 'إرناكولام، كيرالا، الهند'
    }
  }
}

interface LanguageContextProps {
  language: Language
  setLanguage: (lang: Language) => void
  t: TranslationSchema
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem('language') as Language
      if (stored && ['en', 'hi', 'de', 'es', 'ar'].includes(stored)) {
        setLanguageState(stored)
      }
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('language', lang)
    }
    // Update DOM html tags
    const root = document.documentElement
    root.setAttribute('lang', lang)
    if (lang === 'ar') {
      root.setAttribute('dir', 'rtl')
    } else {
      root.setAttribute('dir', 'ltr')
    }
  }

  // Pre-load DOM lang/dir on startup if stored is Arabic
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('lang', language)
    if (language === 'ar') {
      root.setAttribute('dir', 'rtl')
    } else {
      root.setAttribute('dir', 'ltr')
    }
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider')
  }
  return context
}
