export interface Project {
    title: string
    description: string
    stack: string[]
    badge?: 'Client work' | 'Research' | 'Freelance' | 'Academic' | 'Open Source' | 'Internal tool'
    url?: string
}

export const projects: Project[] = [
    {
        title: 'nestjs-satim',
        description:
            'Open-source NestJS package for accepting CIB and Edahabia card payments through the Algerian SATIM gateway. Comes with typed results, a payment history that works with any database layer, and receipts in several languages, so teams can accept national card payments without writing the gateway code themselves.',
        stack: ['NestJS', 'TypeScript', 'REST API'],
        badge: 'Open Source',
        url: 'https://github.com/GTS-MEGHNI/nestjs-satim',
    },
    {
        title: 'laravel-satim',
        description:
            'Open-source Laravel package for accepting CIB and Edahabia card payments through the Algerian SATIM gateway, handling every step of a payment behind a simple API that feels native to Laravel.',
        stack: ['Laravel', 'PHP', 'REST API'],
        badge: 'Open Source',
        url: 'https://github.com/GTS-MEGHNI/laravel-satim',
    },
    {
        title: 'laravel-essentials-kit',
        description:
            'Open-source Laravel starter kit that adds API setup code to your app as code you own: secure defaults, a consistent JSON response format, app-wide error handling, a chosen set of packages, and code quality checks from the first commit.',
        stack: ['Laravel', 'PHP', 'REST API'],
        badge: 'Open Source',
        url: 'https://github.com/GTS-MEGHNI/laravel-essentials-kit',
    },
    {
        title: 'laravel-captcha',
        description:
            'Open-source Laravel package that generates and checks classic image CAPTCHAs, protecting forms from bots without relying on a third-party service.',
        stack: ['Laravel', 'PHP'],
        badge: 'Open Source',
        url: 'https://github.com/GTS-MEGHNI/laravel-captcha',
    },
    {
        title: 'laravel-captcha-js',
        description:
            'Open-source JavaScript client for laravel-captcha, showing the image CAPTCHA and solving a hidden proof-of-work challenge in plain JavaScript, React, and Next.js apps.',
        stack: ['TypeScript', 'React', 'Next.js'],
        badge: 'Open Source',
        url: 'https://github.com/GTS-MEGHNI/laravel-captcha-js',
    },
    {
        title: 'Watchtower — Observability Platform',
        description:
            'Built a monitoring tool that collects errors and logs from the projects the company delivers to its clients. Logs are stored in ClickHouse, with PostgreSQL and Redis alongside, and each project reports through a small SDK, giving engineers one place to see and sort production errors.',
        stack: ['NestJS', 'React', 'TypeScript', 'ClickHouse', 'PostgreSQL', 'Redis'],
        badge: 'Internal tool',
    },
    {
        title: 'Insurance Company Platform Upgrade',
        description:
            'Upgraded an insurance company\'s .NET/React website: rebuilt its CMS and added a new payment API, using AI tools to speed up the work, then redesigned the setup and moved it to new servers to make it more reliable, secure, and fast.',
        stack: ['.NET', 'React', 'Docker', 'Nginx', 'Linux', 'Jenkins', 'Ansible'],
        badge: 'Client work',
    },
    {
        title: 'TM Agency — Credit & Benefits Platform',
        description:
            'Built the backend and admin dashboard for a platform where companies give credit to their employees through agreements. Employees spend the credit on goods or services in a mobile app, and the dashboard manages companies, agreements, employees, and transactions.',
        stack: ['Laravel', 'PostgreSQL'],
        badge: 'Client work',
    },
    {
        title: 'QR Gift Management System',
        description:
            'Built a system to create, hand out, and redeem gifts with QR codes, plus an admin dashboard to run gift campaigns and track redemptions.',
        stack: ['Laravel', 'MySQL'],
        badge: 'Client work',
    },
    {
        title: 'Corporate Portal & Digital Academy — Deployment & DevOps',
        description:
            'Led deployment and DevOps for two platforms, a corporate portal and a digital academy, setting up their servers behind firewalls and reverse proxies. Wrote shell scripts that install packages and deploy the apps, so every release runs the same way.',
        stack: ['Linux', 'Docker', 'Nginx', 'Bash'],
        badge: 'Client work',
    },
    {
        title: 'Quality Control Dashboard',
        description:
            'Full-stack Laravel app for industrial quality control. Serves several client companies from one install, caches with Redis, and runs on multiple app servers to handle more load.',
        stack: ['Laravel', 'Nginx', 'SQL Server', 'Redis', 'Docker'],
        badge: 'Client work',
    },
    {
        title: 'Loan Transactions & Backoffice API',
        description:
            'Built an API for daily online loan transactions and back-office work. Handles secure payments, user login, and role-based permissions, and connects to the front-end apps and outside services.',
        stack: ['Laravel', 'Nginx', 'SQL Server', 'Docker', 'Redis', 'REST API'],
        badge: 'Client work',
    },
    {
        title: 'QHSE Management System',
        description:
            'Built a REST API for a workplace safety (QHSE) system: staff report hazards from a mobile app, and admins track and follow up on them from a web dashboard. Includes user login and role-based permissions.',
        stack: ['Laravel', 'Nginx', 'Linux', 'SQL Server', 'REST API'],
        badge: 'Client work',
    },
    {
        title: 'Clinic Meal Ticketing System',
        description:
            'Built a system where clinic staff scan a QR code at a self-service terminal to print a meal ticket, plus an admin dashboard for ticket records and usage stats.',
        stack: ['Laravel', 'MySQL', 'Node.js'],
        badge: 'Client work',
    },
    {
        title: 'Student Medical Records Management System',
        description:
            'Continued work on an existing app that manages student medical records. Added features to the admin dashboard for managing records, user roles, and privacy rules.',
        stack: ['Laravel', 'MySQL'],
        badge: 'Client work',
    },
    {
        title: 'Natural Beauty Products E-commerce',
        description:
            'Built the customer website and admin dashboard for a natural beauty brand, covering product listings and stock. Works well on mobile and is easy to find in search engines.',
        stack: ['Laravel', 'MySQL'],
        badge: 'Freelance',
    },
    {
        title: 'Bio Groupe Website & Backoffice System',
        description:
            'Built the website and admin dashboard for a laboratory group, used to manage site content and day-to-day operations.',
        stack: ['Laravel', 'MySQL'],
        badge: 'Freelance',
    },
    {
        title: 'Future Power Store Website & Backoffice',
        description:
            'Built an online store and admin dashboard for an electrical equipment distributor. Customers browse and buy products; staff manage stock and orders.',
        stack: ['Laravel', 'MySQL'],
        badge: 'Freelance',
    },
    {
        title: 'Felhanout — Restaurant Deals Platform',
        description:
            'Built the backend for two restaurant deal apps. Restaurant owners use one to manage discounts, loyalty programs, and group offers; customers use the other to find restaurants, get deals, and order.',
        stack: ['Laravel', 'MySQL', 'REST API'],
        badge: 'Client work',
    },
    {
        title: 'Sihaclub — Fitness & Wellness Platform',
        description:
            'Built the backend for a fitness website offering personal workout and nutrition programs for gaining, losing, or keeping weight. Admins manage users, diet plans, and programs.',
        stack: ['Laravel', 'MySQL', 'Linux', 'REST API'],
        badge: 'Freelance',
    },
    {
        title: 'Jexury — Online Jewelry Platform',
        description:
            'Built the backend for an online jewelry store. Customers browse, search, and buy; admins manage stock, categories, orders, and promotions.',
        stack: ['Laravel', 'MySQL', 'Linux', 'REST API'],
        badge: 'Freelance',
    },
    {
        title: 'Numisky — Algeria Tourism Platform',
        description:
            'Built the front end of a tourism website for Algeria, where visitors explore destinations, attractions, and travel information.',
        stack: ['Laravel', 'MySQL', 'Linux'],
        badge: 'Freelance',
    },
    /*{
        title: 'AI Citation Prediction',
        description:
            'Developed a deep learning solution for a national research center to forecast future citation counts for scientific publications using neural networks and data analysis pipelines.',
        stack: ['Database Design'],
        badge: 'Research',
        url: 'https://www.cerist.dz',
    },
    {
        title: 'SAT-3 Solver',
        description:
            'Developed a SAT-3 solver using Java and JavaFX, focusing on efficient algorithm design and a user-friendly interface. The application allows users to input logical formulas and quickly determine satisfiability.',
        stack: [],
        badge: 'Academic',
        url: 'https://github.com/GTS-MEGHNI/3-SAT',
    },
    {
        title: 'SNDL Log Analyzer',
        description:
            'Developed a log analysis tool for a national digital library platform performing detailed information extraction from log files. Enables efficient identification of patterns, errors, and system insights to support monitoring and decision-making.',
        stack: ['MySQL'],
        badge: 'Open Source',
        url: 'https://github.com/GTS-MEGHNI/SNDL-LOG-ANALYZER',
    },
    {
        title: 'Compact Compiler',
        description:
            'Developed a compact compiler in C tailored for educational purposes, demonstrating understanding of programming language concepts, parsing, and code generation.',
        stack: [],
        badge: 'Academic',
        url: 'https://github.com/GTS-MEGHNI/small-compiler',
    },
    {
        title: 'Recipe Lookup',
        description:
            'Developed a recipe lookup application using Vue.js, integrating TheMealDB API to provide comprehensive recipe data. Users can search, browse, and view detailed recipes with an intuitive and responsive interface.',
        stack: [],
        badge: 'Open Source',
        url: 'https://github.com/GTS-MEGHNI/recipe-finder',
    },
    {
        title: 'Lychat — Real-Time Chat App',
        description:
            'Developed a real-time chat application with Vue.js on the front end and Laravel on the back end, enabling instant messaging with an intuitive interface and responsive design.',
        stack: ['Laravel', 'MySQL', 'WebSockets'],
        badge: 'Open Source',
        url: 'https://github.com/GTS-MEGHNI/lychat',
    },*/
]

/** Public packages, shown as the patch panel. */
export const packages: Project[] = projects.filter((p) => p.badge === 'Open Source')

/** Everything that is neither a public package nor a featured internal platform. */
export const shipped: Project[] = projects.filter(
    (p) => p.badge !== 'Open Source' && p.badge !== 'Internal tool'
)
