import { ExternalLink } from '@/components/ui/external-link'
import { COMPANY } from '@/lib/constants'
import type { Locale } from '@/lib/locales'

export interface SiteContent {
  name: string
  /** The name as it breaks over three lines in the headline. */
  nameLines: readonly string[]
  givenName: string
  familyName: string
  role: string
  title: string
  description: string
  skipLink: string
  navLabel: string
  languagesLabel: string
  portraitAlt: string
  intro: React.ReactNode
  whatIDo: {
    heading: string
    intro: React.ReactNode
    responsibilities: readonly { title: string; detail: string }[]
  }
  journey: {
    heading: string
    studies: string
    freelance: React.ReactNode
    sadeem: string
  }
  contact: {
    heading: string
    text: string
    signature: string
    resume: string
  }
  notFound: { metaTitle: string; title: string; text: string; link: string }
  /** Facts that appear only in the structured data for search engines. */
  schema: { university: string; location: string; knowsAbout: readonly string[] }
}

export const CONTENT: Record<Locale, SiteContent> = {
  en: {
    name: 'Mohamed El Amine Meghni',
    nameLines: ['Mohamed', 'El Amine', 'Meghni'],
    givenName: 'Mohamed El Amine',
    familyName: 'Meghni',
    role: 'Technical Director',
    title: 'Mohamed El Amine Meghni | Technical Director at Sadeem',
    description:
      'Mohamed El Amine Meghni is Technical Director at Sadeem Informatique in Algiers. He leads projects from the client’s requirements to production.',
    skipLink: 'Skip to main content',
    navLabel: 'Main navigation',
    languagesLabel: 'Languages',
    portraitAlt: 'Portrait of Mohamed El Amine Meghni',
    intro: (
      <>
        Technical Director at <ExternalLink locale="en" href={COMPANY.url} className="whitespace-nowrap">Sadeem Informatique</ExternalLink>, Algiers.
      </>
    ),
    whatIDo: {
      heading: 'What I do',
      intro: (
      <>
        I am responsible for everything technical at <ExternalLink locale="en" href={COMPANY.url} className="whitespace-nowrap">Sadeem Informatique</ExternalLink>, which builds websites, mobile apps and business software for companies and startups in Algeria.
      </>
    ),
      responsibilities: [
        {
          title: 'I lead the technical department',
          detail:
            'I answer for the architecture, development, integration and servers across Sadeem’s projects.',
        },
        {
          title: 'I agree the requirements with the client',
          detail:
            'I go through the technical needs with the client before development starts, then write the specifications the developers build from.',
        },
        {
          title: 'I design the architecture',
          detail:
            'I decide how the system is built and where it runs, so that it stays reliable and can grow with the client’s business.',
        },
        {
          title: 'I help the team progress',
          detail:
            'I guide the developers in their technical decisions and have mentored more than five juniors.',
        },
        {
          title: 'I am responsible for production',
          detail:
            'I set how the servers are run and how new versions go live.',
        },
      ],
    },
    journey: {
      heading: 'My journey',
      studies:
        'I studied computer science at Houari Boumediene University in Algiers, then stayed for a master’s in artificial intelligence. My research, at the CERIST research center, used deep learning to predict how often scientific articles would be cited.',
      freelance: (
      <>
        From 2019 to 2023 I also worked as a freelancer, leading the backend of three platforms. One of them, <ExternalLink locale="en" href="https://sihaclub.com/">Sihaclub</ExternalLink>, offers personalized nutrition programs and grew past a thousand users. The other two were Jexury, an online jewelry store, and Numisky, a tourism site for Algeria. At the end of 2023 I took a short contract at Felhanout, where I led the backend and guided its developers.
      </>
    ),
      sadeem:
        'I joined Sadeem in April 2024 as a full‑stack developer. I then moved to the backend, where I designed the databases, the architecture and the APIs, with their documentation. Next I took on DevOps: the production servers, deployments and monitoring. Today I am the Technical Director, responsible for everything technical.',
    },
    contact: {
      heading: 'Contact',
      text: 'Write to me about a project you want to discuss with Sadeem, or about a technical question.',
      signature: 'Mohamed El Amine Meghni, Technical Director at Sadeem Informatique',
      resume: 'Download my CV (PDF)',
    },
    notFound: {
      metaTitle: 'Page not found | Mohamed El Amine Meghni',
      title: 'Page not found',
      text: 'This page does not exist, or it has moved.',
      link: 'Go to the home page',
    },
    schema: {
      university: 'University of Science and Technology Houari Boumediene (USTHB)',
      location: 'Algiers, Algeria',
      knowsAbout: ['Software architecture', 'Technical specifications', 'Technical leadership', 'Backend development', 'CI/CD', 'Linux servers'],
    },
  },
  fr: {
    name: 'Mohamed El Amine Meghni',
    nameLines: ['Mohamed', 'El Amine', 'Meghni'],
    givenName: 'Mohamed El Amine',
    familyName: 'Meghni',
    role: 'Directeur technique',
    title: 'Mohamed El Amine Meghni | Directeur technique chez Sadeem',
    description:
      'Mohamed El Amine Meghni, Directeur technique chez Sadeem Informatique à Alger, dirige les projets depuis les besoins du client jusqu\'à la mise en ligne.',
    skipLink: 'Aller au contenu principal',
    navLabel: 'Navigation principale',
    languagesLabel: 'Langues',
    portraitAlt: 'Portrait de Mohamed El Amine Meghni',
    intro: (
      <>
        Directeur technique chez <ExternalLink locale="fr" href={COMPANY.url} className="whitespace-nowrap">Sadeem Informatique</ExternalLink>, à Alger.
      </>
    ),
    whatIDo: {
      heading: 'Mon rôle',
      intro: (
      <>
        Je suis responsable de toute la partie technique chez <ExternalLink locale="fr" href={COMPANY.url} className="whitespace-nowrap">Sadeem Informatique</ExternalLink>, qui crée des sites web, des applications mobiles et des logiciels de gestion pour les entreprises et les startups en Algérie.
      </>
    ),
      responsibilities: [
        {
          title: 'Je dirige le département technique',
          detail:
            'Je réponds de l\'architecture, du développement, de l\'intégration et des serveurs pour l\'ensemble des projets de Sadeem.',
        },
        {
          title: 'Je définis les besoins avec le client',
          detail:
            'Avant le début du développement, j\'étudie les besoins techniques avec le client. Je rédige ensuite le cahier des charges que suivent les développeurs.',
        },
        {
          title: 'Je conçois l\'architecture',
          detail:
            'Je décide comment le système est construit et où il est hébergé, pour qu\'il reste fiable et puisse grandir avec l\'activité du client.',
        },
        {
          title: 'Je fais progresser l\'équipe',
          detail:
            'J\'accompagne les développeurs dans leurs choix techniques et j\'ai encadré plus de cinq débutants.',
        },
        {
          title: 'Je suis responsable de la production',
          detail:
            'Je définis la façon dont les serveurs sont gérés et dont les nouvelles versions sont mises en ligne.',
        },
      ],
    },
    journey: {
      heading: 'Mon parcours',
      studies:
        'J\'ai étudié l\'informatique à l\'université Houari Boumediene d\'Alger, puis j\'y ai fait un master en intelligence artificielle. Mes recherches, au centre de recherche CERIST, utilisaient l\'apprentissage profond pour prédire combien de fois un article scientifique serait cité.',
      freelance: (
      <>
        De 2019 à 2023, j&apos;ai aussi travaillé en freelance et dirigé le développement backend (la partie serveur) de trois plateformes. L&apos;une d&apos;elles, <ExternalLink locale="fr" href="https://sihaclub.com/">Sihaclub</ExternalLink>, propose des programmes de nutrition personnalisés et a dépassé les mille utilisateurs. Les deux autres étaient Jexury, une bijouterie en ligne, et Numisky, un site de tourisme sur l&apos;Algérie. Fin 2023, j&apos;ai eu un contrat court chez Felhanout, où j&apos;ai dirigé le backend et guidé les développeurs.
      </>
    ),
      sadeem:
        'J\'ai rejoint Sadeem en avril 2024 comme développeur full‑stack. Je suis ensuite passé au backend, où j\'ai conçu les bases de données, l\'architecture et les API, avec leur documentation. Puis j\'ai pris en charge le DevOps : les serveurs de production, les déploiements et la surveillance. Aujourd\'hui, je suis Directeur technique, responsable de toute la partie technique.',
    },
    contact: {
      heading: 'Contact',
      text: 'Écrivez-moi pour parler d\'un projet à confier à Sadeem, ou pour une question technique.',
      signature: 'Mohamed El Amine Meghni, Directeur technique chez Sadeem Informatique',
      resume: 'Télécharger mon CV (PDF, en anglais)',
    },
    notFound: {
      metaTitle: 'Page introuvable | Mohamed El Amine Meghni',
      title: 'Page introuvable',
      text: 'Cette page n\'existe pas ou a été déplacée.',
      link: 'Aller à la page d\'accueil',
    },
    schema: {
      university: 'Université des sciences et de la technologie Houari Boumediene (USTHB)',
      location: 'Alger, Algérie',
      knowsAbout: ['Architecture logicielle', 'Cahiers des charges techniques', 'Direction technique d\'équipes', 'Développement backend', 'CI/CD', 'Serveurs Linux'],
    },
  },
  ar: {
    name: 'محمد الأمين مغني',
    nameLines: ['محمد', 'الأمين', 'مغني'],
    givenName: 'محمد الأمين',
    familyName: 'مغني',
    role: 'المدير التقني',
    title: 'محمد الأمين مغني | المدير التقني في سديم',
    description:
      'محمد الأمين مغني، المدير التقني في سديم للمعلوماتية بالجزائر العاصمة، يقود المشاريع من متطلبات العميل حتى الإطلاق.',
    skipLink: 'الانتقال إلى المحتوى الرئيسي',
    navLabel: 'القائمة الرئيسية',
    languagesLabel: 'اللغات',
    portraitAlt: 'صورة محمد الأمين مغني',
    intro: (
      <>
        المدير التقني في <ExternalLink locale="ar" href={COMPANY.url} className="whitespace-nowrap">سديم للمعلوماتية</ExternalLink>، الجزائر العاصمة.
      </>
    ),
    whatIDo: {
      heading: 'ما أقوم به',
      intro: (
      <>
        أنا المسؤول عن كل ما هو تقني في <ExternalLink locale="ar" href={COMPANY.url} className="whitespace-nowrap">سديم للمعلوماتية</ExternalLink>، وهي شركة تطوّر مواقع الويب وتطبيقات الهاتف وبرامج التسيير للمؤسسات والشركات الناشئة في الجزائر.
      </>
    ),
      responsibilities: [
        {
          title: 'أقود القسم التقني',
          detail:
            'أتولّى مسؤولية البنية التقنية والتطوير والتكامل والخوادم في مشاريع سديم.',
        },
        {
          title: 'أحدّد المتطلبات مع العميل',
          detail:
            'قبل بدء التطوير، أدرس الاحتياجات التقنية مع العميل، ثم أكتب دفتر الشروط الذي يعتمد عليه المطوّرون في عملهم.',
        },
        {
          title: 'أصمّم البنية التقنية',
          detail:
            'أقرّر كيف يُبنى النظام وأين يُستضاف، ليبقى موثوقًا وقادرًا على النمو مع نشاط العميل.',
        },
        {
          title: 'أساعد الفريق على التطوّر',
          detail:
            'أوجّه المطوّرين في قراراتهم التقنية، وقد أشرفت على تأطير أكثر من خمسة مطوّرين مبتدئين.',
        },
        {
          title: 'أتولّى مسؤولية بيئة الإنتاج',
          detail:
            'أحدّد طريقة إدارة الخوادم وطريقة نشر الإصدارات الجديدة.',
        },
      ],
    },
    journey: {
      heading: 'مسيرتي',
      studies:
        'درست الإعلام الآلي في جامعة هواري بومدين بالجزائر العاصمة، ثم تابعت فيها دراسة الماستر في الذكاء الاصطناعي. وفي مركز البحث CERIST، استخدمت في بحثي التعلّم العميق للتنبؤ بعدد المرات التي سيُستشهد فيها بالمقالات العلمية.',
      freelance: (
      <>
        من 2019 إلى 2023، عملت أيضًا بشكل مستقل، وقدت تطوير الواجهة الخلفية (الجزء الذي يعمل على الخادم) لثلاث منصّات. إحداها <ExternalLink locale="ar" href="https://sihaclub.com/">Sihaclub</ExternalLink>، التي تقدّم برامج تغذية مخصّصة وتجاوز عدد مستخدميها الألف. أما الأخريان فهما Jexury، وهو متجر مجوهرات على الإنترنت، وNumisky، وهو موقع للسياحة في الجزائر. وفي نهاية 2023، عملت بعقد قصير في Felhanout، حيث قدت تطوير الواجهة الخلفية ووجّهت المطوّرين.
      </>
    ),
      sadeem:
        'انضممت إلى سديم في أبريل 2024 مطوّرًا للواجهة والخادم معًا. ثم انتقلت إلى الواجهة الخلفية، فصمّمت قواعد البيانات والبنية التقنية وواجهات API مع توثيقها. بعدها تولّيت DevOps: خوادم الإنتاج ونشر الإصدارات والمراقبة. واليوم أنا المدير التقني، والمسؤول عن كل ما هو تقني.',
    },
    contact: {
      heading: 'التواصل',
      text: 'راسلني بشأن مشروع تودّ مناقشته مع سديم، أو لطرح سؤال تقني.',
      signature: 'محمد الأمين مغني، المدير التقني في سديم للمعلوماتية',
      resume: 'تحميل سيرتي الذاتية (PDF، بالإنجليزية)',
    },
    notFound: {
      metaTitle: 'الصفحة غير موجودة | محمد الأمين مغني',
      title: 'الصفحة غير موجودة',
      text: 'هذه الصفحة غير موجودة أو نُقلت إلى عنوان آخر.',
      link: 'الذهاب إلى الصفحة الرئيسية',
    },
    schema: {
      university: 'جامعة هواري بومدين للعلوم والتكنولوجيا (USTHB)',
      location: 'الجزائر العاصمة، الجزائر',
      knowsAbout: ['هندسة البرمجيات', 'دفاتر الشروط التقنية', 'القيادة التقنية', 'تطوير الواجهة الخلفية', 'CI/CD', 'خوادم لينكس'],
    },
  },
}
