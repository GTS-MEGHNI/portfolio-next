import { Fragment } from 'react'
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
  /** Said just before the name in the hero. */
  greeting: string
  intro: React.ReactNode
  contactCta: string
  whatIDo: {
    heading: string
    intro: React.ReactNode
    responsibilities: readonly { title: string; detail: string }[]
    /** Fills the last cell of the grid, above the contact button. */
    prompt: string
    promptDetail: string
  }
  journey: {
    heading: string
    /** Told in order. */
    chapters: readonly {
      period: string
      title: string
      /** One entry for each paragraph. */
      text: readonly React.ReactNode[]
    }[]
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
      'Mohamed El Amine Meghni is Technical Director at Sadeem Informatique in Algiers, responsible for client projects and all the company’s technical needs.',
    skipLink: 'Skip to main content',
    navLabel: 'Main navigation',
    languagesLabel: 'Languages',
    portraitAlt: 'Portrait of Mohamed El Amine Meghni',
    intro: (
      <>
        Technical Director at <ExternalLink locale="en" href={COMPANY.url} className="whitespace-nowrap">Sadeem Informatique</ExternalLink>, Algiers. I am responsible for all the company’s technical needs: client projects, internal systems, servers and the development team.
      </>
    ),
    greeting: 'Hello, I’m',
    contactCta: 'Contact me',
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
      prompt: 'Want to talk tech?',
      promptDetail: 'A project, a question, an idea or anything else related to tech: write to me.',
    },
    journey: {
      heading: 'My journey',
      chapters: [
        {
          period: 'University',
          title: 'It started with research',
          text: [
            'I studied computer science at Houari Boumediene University in Algiers, then stayed for a master’s in artificial intelligence.',
            'My research took place at the CERIST research center. I built deep learning models that predict how often scientific articles will be cited, which also meant preparing large sets of data.',
          ],
        },
        {
          period: '2019 to 2023',
          title: 'Meanwhile, I had my first clients',
          text: [
            <Fragment key="platforms">As a freelancer, I led the backend of three platforms: <ExternalLink locale="en" href="https://sihaclub.com/">Sihaclub</ExternalLink> for nutrition, Jexury for jewelry and Numisky for tourism.</Fragment>,
            'I built their user accounts, scheduling and payments, and handled their deployment. Sihaclub grew past a thousand users.',
            'At the end of 2023, I took a short contract at Felhanout, where I led the backend and guided the developers.',
          ],
        },
        {
          period: 'April 2024',
          title: 'Then I joined Sadeem',
          text: [
            'I came in as a full‑stack developer. As the company took on bigger products, I moved to the backend to design databases, architecture and APIs.',
            'The products kept growing, so I took on the servers too. I set up the company’s production servers, the automated deployments and the monitoring.',
          ],
        },
        {
          period: 'Today',
          title: 'Now I lead the technical side',
          text: [
            'I am the Technical Director of Sadeem, responsible for everything technical: architecture, development, integration and servers.',
            'I write the specifications and design the architecture before development starts, then guide the developers who build it.',
          ],
        },
      ],
    },
    contact: {
      heading: 'Contact',
      text: 'Write to me about a project, a technical question or anything else related to tech.',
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
      'Mohamed El Amine Meghni, Directeur technique chez Sadeem Informatique à Alger, dirige les projets clients et toute la partie technique de l’entreprise.',
    skipLink: 'Aller au contenu principal',
    navLabel: 'Navigation principale',
    languagesLabel: 'Langues',
    portraitAlt: 'Portrait de Mohamed El Amine Meghni',
    intro: (
      <>
        Directeur technique chez <ExternalLink locale="fr" href={COMPANY.url} className="whitespace-nowrap">Sadeem Informatique</ExternalLink>, à Alger. Je suis responsable de tous les besoins techniques de l’entreprise&nbsp;: projets clients, systèmes internes, serveurs et équipe de développement.
      </>
    ),
    greeting: 'Bonjour, je suis',
    contactCta: 'Me contacter',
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
      prompt: 'Envie de parler tech ?',
      promptDetail: 'Un projet, une question, une idée ou tout autre sujet technique : écrivez‑moi.',
    },
    journey: {
      heading: 'Mon parcours',
      chapters: [
        {
          period: 'Université',
          title: 'Tout a commencé par la recherche',
          text: [
            'J’ai étudié l’informatique à l’université Houari Boumediene d’Alger, puis j’y ai fait un master en intelligence artificielle.',
            'J’ai mené mes recherches au centre de recherche CERIST. J’y ai construit des modèles d’apprentissage profond qui prédisent combien de fois un article scientifique sera cité, ce qui demandait aussi de préparer de grands volumes de données.',
          ],
        },
        {
          period: 'De 2019 à 2023',
          title: 'En parallèle, mes premiers clients',
          text: [
            <Fragment key="platforms">En freelance, j’ai dirigé le backend (la partie serveur) de trois plateformes&nbsp;: <ExternalLink locale="fr" href="https://sihaclub.com/">Sihaclub</ExternalLink> pour la nutrition, Jexury pour la bijouterie et Numisky pour le tourisme.</Fragment>,
            'J’ai développé les comptes utilisateurs, la planification et les paiements, et je me suis occupé de la mise en ligne. Sihaclub a dépassé les mille utilisateurs.',
            'Fin 2023, j’ai eu un contrat court chez Felhanout, où j’ai dirigé le backend et guidé les développeurs.',
          ],
        },
        {
          period: 'Avril 2024',
          title: 'Puis j’ai rejoint Sadeem',
          text: [
            'Je suis arrivé comme développeur full‑stack. Quand l’entreprise a pris des produits plus importants, je suis passé au backend pour concevoir les bases de données, l’architecture et les API.',
            'Les produits ont continué à grandir, et j’ai aussi pris en charge les serveurs. J’ai mis en place les serveurs de production de l’entreprise, les déploiements automatisés et la surveillance.',
          ],
        },
        {
          period: 'Aujourd’hui',
          title: 'Maintenant, je dirige la partie technique',
          text: [
            'Je suis Directeur technique de Sadeem, responsable de toute la partie technique : architecture, développement, intégration et serveurs.',
            'Je rédige les cahiers des charges et je conçois l’architecture avant le début du développement, puis je guide les développeurs qui la réalisent.',
          ],
        },
      ],
    },
    contact: {
      heading: 'Contact',
      text: 'Écrivez‑moi pour un projet, une question ou tout autre sujet technique.',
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
      'محمد الأمين مغني، المدير التقني في سديم للمعلوماتية بالجزائر العاصمة، مسؤول عن مشاريع العملاء وكل الاحتياجات التقنية للشركة.',
    skipLink: 'الانتقال إلى المحتوى الرئيسي',
    navLabel: 'القائمة الرئيسية',
    languagesLabel: 'اللغات',
    portraitAlt: 'صورة محمد الأمين مغني',
    intro: (
      <>
        المدير التقني في <ExternalLink locale="ar" href={COMPANY.url} className="whitespace-nowrap">سديم للمعلوماتية</ExternalLink>، الجزائر العاصمة. أنا المسؤول عن كل الاحتياجات التقنية للشركة: مشاريع العملاء والأنظمة الداخلية والخوادم وفريق التطوير.
      </>
    ),
    greeting: 'مرحبًا، أنا',
    contactCta: 'تواصل معي',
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
      prompt: 'تودّ الحديث عن التقنية؟',
      promptDetail: 'مشروع أو سؤال أو فكرة أو أي موضوع تقني آخر: راسلني.',
    },
    journey: {
      heading: 'مسيرتي',
      chapters: [
        {
          period: 'الجامعة',
          title: 'بدأت القصة بالبحث العلمي',
          text: [
            'درست الإعلام الآلي في جامعة هواري بومدين بالجزائر العاصمة، ثم تابعت فيها دراسة الماستر في الذكاء الاصطناعي.',
            'أجريت بحثي في مركز البحث CERIST، حيث بنيت نماذج تعلّم عميق تتنبأ بعدد المرات التي سيُستشهد فيها بالمقالات العلمية، وتطلّب ذلك أيضًا تحضير كميات كبيرة من البيانات.',
          ],
        },
        {
          period: 'من 2019 إلى 2023',
          title: 'وفي الوقت نفسه، أوائل عملائي',
          text: [
            <Fragment key="platforms">عملت بشكل مستقل وقدت تطوير الواجهة الخلفية (الجزء الذي يعمل على الخادم) لثلاث منصّات: <ExternalLink locale="ar" href="https://sihaclub.com/">Sihaclub</ExternalLink> للتغذية، وJexury للمجوهرات، وNumisky للسياحة.</Fragment>,
            'طوّرت حسابات المستخدمين والمواعيد والدفع، وتولّيت نشر المنصّات على الخوادم. وتجاوز عدد مستخدمي Sihaclub الألف.',
            'وفي نهاية 2023، عملت بعقد قصير في Felhanout، حيث قدت تطوير الواجهة الخلفية ووجّهت المطوّرين.',
          ],
        },
        {
          period: 'أبريل 2024',
          title: 'ثم انضممت إلى سديم',
          text: [
            'بدأت مطوّرًا للواجهة والخادم معًا. ومع انتقال الشركة إلى منتجات أكبر، انتقلت إلى الواجهة الخلفية لأصمّم قواعد البيانات والبنية التقنية وواجهات API.',
            'واصلت المنتجات نموّها، فتولّيت الخوادم أيضًا: جهّزت خوادم الإنتاج الخاصة بالشركة، والنشر الآلي للإصدارات، والمراقبة.',
          ],
        },
        {
          period: 'اليوم',
          title: 'والآن أقود الجانب التقني',
          text: [
            'أنا المدير التقني في سديم، والمسؤول عن كل ما هو تقني: البنية التقنية والتطوير والتكامل والخوادم.',
            'أكتب دفاتر الشروط وأصمّم البنية التقنية قبل بدء التطوير، ثم أوجّه المطوّرين الذين ينفّذونها.',
          ],
        },
      ],
    },
    contact: {
      heading: 'التواصل',
      text: 'راسلني بشأن مشروع أو سؤال أو أي موضوع تقني آخر.',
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
