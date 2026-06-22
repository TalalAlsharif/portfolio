const currentYearElement = document.getElementById('currentYear');

if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

const translations = {
    en: {
        nav_projects: "Projects",
        nav_experience: "Experience",
        nav_skills: "Skills",
        nav_education: "Education",
        nav_contact: "Contact",
        btn_contact_nav: "Contact",

        hero_role: "Computer Science Student",
        hero_greeting: "Hi, I'm",
        hero_name: "Talal Alsharif",
        hero_subtitle: "Computer Science student interested in Web Development, UI Development, and Requirements Analysis, with a growing interest in Full-Stack Web Development.",
        btn_view_projects: "View Projects",
        btn_about_me: "About Me",

        strip_1: "2 Selected Projects",
        strip_2: "Web Development",
        strip_3: "Requirements & Documentation",
        strip_4: "Exploring Full-Stack",

        modal_about_title: "About Me",
        modal_about_text:
            "<p class='text-muted-custom fs-5 lh-lg mb-4'>I am a Computer Science student interested in Web Development and UI Development, with a focus on building clear, organized, and user-friendly web pages. I enjoy understanding ideas and requirements before turning them into practical digital interfaces.</p><p class='text-muted-custom fs-5 lh-lg mb-0'>I am currently improving my skills in HTML, CSS, JavaScript, Bootstrap, Git, and GitHub, while gradually exploring Full-Stack Web Development through practical projects. Alongside my technical interests, I also value student activities, teamwork, and volunteer work.</p>",

        section_projects: "Featured Projects",
        section_experience: "Experience & Activities",
        section_skills: "Skills & Expertise",
        section_education: "Education",
        section_certifications: "Certifications",
        section_contact: "Let's Connect",

        status_present: "Present",

        exp_1_title: "Current Intern",
        exp_1_org: "Emirate of Makkah Province",
        exp_1_dept: "General Dept. of IT and Digital Transformation",
        exp_1_desc: "Working on structuring the Technical Project Management Office website.",

        exp_2_title: "Current Member",
        exp_2_org: "Creativity & Entrepreneurship Club | Umm Al-Qura University",
        exp_2_desc: "Currently participating in student activities related to creativity, entrepreneurship, collaboration, and university initiatives.",

        skill_cat_1: "Programming & Web",
        skill_cat_2: "Requirements & Documentation",
        skill_cat_3: "Modern Tech Learning",

        edu_degree: "B.Sc. in Computer Science",
        edu_uni: "Umm Al-Qura University",
        edu_date: "Expected Graduation: June 2027",

        proj1_type: "Data Annotation Platform",
        proj1_title: "3izzna-blhjtna",
        proj1_desc: "A web-based data annotation platform focused on Arabic dialect content and structured annotation workflows.",
        proj1_h1: "Team academic project.",
        proj1_h2: "Supported open-ended Q&A and multiple choice annotation modes.",
        proj1_h3: "Applied SDLC principles and included technical documentation.",
        proj1_link: "GitHub Repository",

        proj2_type: "Software Engineering / Documentation Project",
        proj2_title: "Delivery App SRS",
        proj2_desc: "A Software Requirements Specification document prepared for a Delivery App as an academic software engineering project. Covers restaurant search, basket flow, payment, and order tracking.",
        proj2_h1: "Defined product scope, functional areas, and user classes.",
        proj2_h2: "Highlighted NFRs: response time, scalability up to 10k users, encryption, and access control.",
        proj2_h3: "Included UML analysis models such as use case, sequence, context, class, and activity diagrams.",
        proj2_link: "Documentation available upon request"
    },

    ar: {
        nav_projects: "المشاريع",
        nav_experience: "الخبرات",
        nav_skills: "المهارات",
        nav_education: "التعليم",
        nav_contact: "تواصل معي",
        btn_contact_nav: "تواصل معي",

        hero_role: "طالب علوم حاسب",
        hero_greeting: "أهلاً، أنا",
        hero_name: "طلال الشريف",
        hero_subtitle: "طالب علوم حاسب مهتم بتطوير الويب وبناء واجهات استخدام واضحة ومنظمة، مع اهتمام بفهم المتطلبات وتحويل الأفكار إلى صفحات عملية وسهلة الاستخدام.",
        btn_view_projects: "عرض المشاريع",
        btn_about_me: "نبذة عني",

        strip_1: "مشروعين مختارين",
        strip_2: "تطوير الويب",
        strip_3: "تحليل المتطلبات والتوثيق",
        strip_4: "استكشاف Full-Stack",

        modal_about_title: "نبذة عني",
        modal_about_text:
            "<p class='text-muted-custom fs-5 lh-lg mb-4'>أنا طالب علوم حاسب مهتم بتطوير الويب وبناء واجهات استخدام واضحة ومنظمة. أركز على فهم الفكرة والمتطلبات قبل التنفيذ، وتحويلها إلى صفحات عملية وسهلة الاستخدام.</p><p class='text-muted-custom fs-5 lh-lg mb-0'>أعمل حاليًا على تطوير مهاراتي في HTML وCSS وJavaScript وBootstrap وGit وGitHub، وأسعى للتوسع تدريجيًا في تطوير الويب للوصول إلى مستوى Full-Stack من خلال مشاريع عملية. وإلى جانب اهتماماتي التقنية، أقدّر الأنشطة الطلابية والعمل الجماعي والمبادرات التطوعية.</p>",

        section_projects: "أبرز المشاريع",
        section_experience: "الخبرات والأنشطة",
        section_skills: "المهارات والخبرات",
        section_education: "التعليم",
        section_certifications: "الشهادات المعتمدة",
        section_contact: "تواصل معي",

        status_present: "الحالي",

        exp_1_title: "متدرب حالي",
        exp_1_org: "إمارة منطقة مكة المكرمة",
        exp_1_dept: "الإدارة العامة لتقنية المعلومات والتحول الرقمي",
        exp_1_desc: "العمل على هيكلة الموقع الإلكتروني لمكتب إدارة المشاريع التقنية في الإمارة.",

        exp_2_title: "عضو حالي",
        exp_2_org: "نادي الإبداع وريادة الأعمال | جامعة أم القرى",
        exp_2_desc: "المشاركة حاليًا في الأنشطة الطلابية المتعلقة بالإبداع وريادة الأعمال والتعاون والمبادرات الجامعية.",

        skill_cat_1: "البرمجة وتطوير الويب",
        skill_cat_2: "تحليل المتطلبات والتوثيق",
        skill_cat_3: "تعلم التقنيات الحديثة",

        edu_degree: "بكالوريوس علوم الحاسب الآلي",
        edu_uni: "جامعة أم القرى",
        edu_date: "التخرج المتوقع: يونيو 2027",

        /* Projects Data Text Arabic */
        proj1_type: "منصة وسم بيانات",
        proj1_title: "عزنا بلهجتنا",
        proj1_desc: "منصة ويب لوسم البيانات تركز على محتوى اللهجات العربية وسير عمل الوسم المنظم.",
        proj1_h1: "مشروع أكاديمي جماعي.",
        proj1_h2: "دعم أنماط الوسم المختلفة، مثل الأسئلة المفتوحة والاختيارات المتعددة.",
        proj1_h3: "تطبيق مبادئ دورة حياة تطوير البرمجيات وإعداد التوثيق الفني.",
        proj1_link: "مستودع GitHub",

        proj2_type: "توثيق هندسة برمجيات",
        proj2_title: "وثيقة متطلبات تطبيق توصيل",
        proj2_desc: "وثيقة مواصفات متطلبات البرامج SRS لتطبيق توصيل، أُعدت كمشروع أكاديمي في هندسة البرمجيات. تغطي وظائف مثل البحث عن المطاعم، سلة المشتريات، الدفع، وتتبع الطلبات.",
        proj2_h1: "تحديد نطاق المنتج والوظائف وفئات المستخدمين.",
        proj2_h2: "توضيح المتطلبات غير الوظيفية، مثل سرعة الاستجابة، قابلية التوسع، التشفير، والتحكم في الوصول.",
        proj2_h3: "إعداد نماذج UML تحليلية، مثل حالات الاستخدام، التسلسل، السياق، الفئات، والأنشطة.",
        proj2_link: "الوثائق متاحة عند الطلب"
    }
};

let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
    currentLang = lang;

    const htmlTag = document.documentElement;
    const bsLink = document.getElementById('bootstrap-css');
    const langBtnText = document.getElementById('langText');

    if (lang === 'ar') {
        htmlTag.setAttribute('lang', 'ar');
        htmlTag.setAttribute('dir', 'rtl');

        if (bsLink) {
            bsLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.rtl.min.css';
        }

        if (langBtnText) {
            langBtnText.textContent = 'EN';
        }
    } else {
        htmlTag.setAttribute('lang', 'en');
        htmlTag.setAttribute('dir', 'ltr');

        if (bsLink) {
            bsLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css';
        }

        if (langBtnText) {
            langBtnText.textContent = 'AR';
        }
    }

    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.getAttribute('data-i18n');

        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    localStorage.setItem('lang', lang);
}

const langToggleBtn = document.getElementById('langToggleBtn');

if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
        setLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
}

const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        applyTheme(newTheme);
    });
}

function applyTheme(theme) {
    htmlElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);

    if (!themeIcon) return;

    if (theme === 'dark') {
        themeIcon.classList.remove('bi-moon-stars-fill');
        themeIcon.classList.add('bi-sun-fill');
    } else {
        themeIcon.classList.remove('bi-sun-fill');
        themeIcon.classList.add('bi-moon-stars-fill');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);

    document.querySelectorAll('.navbar-nav .nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            const navbarCollapse = document.getElementById('navbarNav');

            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });

                bsCollapse.hide();
            }
        });
    });
});