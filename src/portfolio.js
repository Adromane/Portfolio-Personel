/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: true, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Patrick Vieira Portfolio",
  description:
    "A passionate individual who always thrives to work on end to end products which develop sustainable and scalable social and technical systems to create impact.",
  og: {
    title: "Patrick Vieira Portfolio",
    type: "website",
    url: "http://ashutoshhathidara.com/",
  },
};

//Home Page
const greeting = {
  title: "Patrick Vieira Gomes",
  logo_name: "Patrick Vieira Gomes",
  nickname: "Patrickvieiragomes",
  subTitle:
    "Développeur & administrateur systèmes, je transforme les idées en solutions digitales robustes, sécurisées et évolutives. Découvrez mes réalisations et construisons ensemble vos projets.",
  resumeLink:
    "https://drive.google.com/file/d/1ddfKuGSptFMVQcW80WkLRwvOHi145gzf/view?usp=drive_link",
  portfolio_repository: "https://github.com/Adromane",
  githubProfile: "https://github.com/Adromane",
};

const socialMediaLinks = [
  /* Your Social Media Link */
  // github: "https://github.com/Adromane",
  // linkedin: "https://www.linkedin.com/feed/",
  // gmail: "ashutoshhathidara98@gmail.com",
  // gmail: "ashutoshhathidara98@gmail.com",
  // twitter: "https://twitter.com/home",
  // instagram: "https://www.instagram.com/"

  {
    name: "Github",
    link: "https://github.com/Adromane",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/feed/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },

  {
    name: "Gmail",
    link: "mailto:vieirapatrik97@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
  {
    name: "Whatsapp",
    link: "https://wa.me/957438837",
    fontAwesomeIcon: "fa-whatsapp", // Reference https://fontawesome.com/icons/instagram?style=brands
    backgroundColor: "#198754", // Reference https://simpleicons.org/?q=instagram
  },

  {
    name: "Instagram",
    link: "https://www.instagram.com/",
    fontAwesomeIcon: "fa-instagram", // Reference https://fontawesome.com/icons/instagram?style=brands
    backgroundColor: "#E4405F", // Reference https://simpleicons.org/?q=instagram
  },
];

const skills = {
  data: [
    {
      title: "Data Science & AI",
      fileName: "DataScienceImg",
      skills: [
        "⚡ Developpement de sites Web reactifs a l'aide de frameworks tels que Bootstrap.",
        "⚡ Capacite a travailler en equipe et a collaborer avec differents domaines.",
        "⚡ Optimisation du site Web pour ameliorer la vitesse de chargement et l'experience utilisateur.",
      ],
      softwareSkills: [
        {
          skillName: "Tensorflow",
          fontAwesomeClassname: "logos-tensorflow",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Keras",
          fontAwesomeClassname: "simple-icons:keras",
          style: {
            backgroundColor: "white",
            color: "#D00000",
          },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "logos-pytorch",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "Deeplearning",
          imageSrc: "deeplearning_ai_logo.png",
        },
      ],
    },
    {
      title: "Full Stack Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Creation d'un site Web reactif avec React-Redux",
        "⚡ Developpement d'applications mobiles a l'aide de Flutter, React Native et d'applications Android solo a l'aide de Kotlin",
        "⚡Creation du backend de l'application dans Node, Express & Flask",
      ],
      softwareSkills: [
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: {
            color: "#E34F26",
          },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: {
            color: "#1572B6",
          },
        },
        {},
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            backgroundColor: "#000000",
            color: "#F7DF1E",
          },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "simple-icons:node-dot-js",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "NPM",
          fontAwesomeClassname: "simple-icons:npm",
          style: {
            color: "#CB3837",
          },
        },

        {
          skillName: "Flutter",
          fontAwesomeClassname: "simple-icons:flutter",
          style: {
            color: "#02569B",
          },
        },
      ],
    },
    {
      title: "Cloud Infra-Architecture",
      fileName: "CloudInfraImg",
      skills: [
        "⚡Expérience de travail sur plusieurs plates-formes cloud",
        "⚡Hébergement et maintenance de sites Web sur des instances de machines virtuelles avec integration de bases de donnees",
        "⚡Déploiement de modeles d'apprentissage en profondeur sur le cloud a utiliser sur les appareils mobiles",
        "⚡Mise en place de la base de donnees au serveur.",
      ],
      softwareSkills: [
        {
          skillName: "GCP",
          fontAwesomeClassname: "simple-icons:googlecloud",
          style: {
            color: "#4285F4",
          },
        },
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: {
            color: "#FF9900",
          },
        },
        {
          skillName: "Azure",
          fontAwesomeClassname: "simple-icons:microsoftazure",
          style: {
            color: "#0089D6",
          },
        },
        {
          skillName: "Firebase",
          fontAwesomeClassname: "simple-icons:firebase",
          style: {
            color: "#FFCA28",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: {
            color: "#47A248",
          },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#1488C6",
          },
        },
      ],
    },
    {
      title: "UI/UX Design",
      fileName: "DesignImg",
      skills: [
        "⚡Concevoir une interface utilisateur très attrayante pour les applications mobiles et Web",
        "⚡Personnaliser les conceptions de logo et créer des logos à partir de zero",
        "⚡Créer le flux des fonctionnalités de l'application pour optimiser l'expérience utilisateur",
      ],
      softwareSkills: [
        {
          skillName: "Adobe XD",
          fontAwesomeClassname: "simple-icons:adobexd",
          style: {
            color: "#FF2BC2",
          },
        },
        {
          skillName: "Figma",
          fontAwesomeClassname: "simple-icons:figma",
          style: {
            color: "#F24E1E",
          },
        },
        {
          skillName: "Adobe Illustrator",
          fontAwesomeClassname: "simple-icons:adobeillustrator",
          style: {
            color: "#FF7C00",
          },
        },
        {
          skillName: "",
          fontAwesomeClassname: "",
          style: {
            color: "#000000",
          },
        },
      ],
    },
  ],
};

// formation Page
const competitiveSites = {
  competitiveSites: [{}],
};

const degrees = {
  degrees: [
    {
      title: "Université Catholique de l'Afrique de l'Ouest (UCAO)",
      title_fr: "Université Catholique de l'Afrique de l'Ouest (UCAO)",
      title_pt: "Université Catholique de l'Afrique de l'Ouest (UCAO)",
      title_en: "Catholic University of West Africa (UCAO)",

      subtitle: "MASTER SPÉCIALISÉ EN INFORMATIQUE DE GESTION",
      subtitle_fr: "MASTER SPÉCIALISÉ EN INFORMATIQUE DE GESTION",
      subtitle_pt: "MESTRADO ESPECIALIZADO EM INFORMÁTICA DE GESTÃO",
      subtitle_en:
        "SPECIALIZED MASTER'S DEGREE IN MANAGEMENT INFORMATION SYSTEMS",

      logo_path: "1622120545040-removebg-preview.png",
      alt_name: "Institut Supérieur de Gestion Saint Michel",
      duration: "2023-2024",

      descriptions: [
        "⚡J'ai étudié les sujets de base du génie logiciel comme les algorithmes, les SGBD, les systèmes d'exploitation, etc.",
        "⚡En dehors de cela, j'ai suivi des cours sur les sciences de la programmation telles que HTML, CSS, Node.js, React et JavaScript, le cloud computing et le développement Front-end et Backend.",
        "⚡Systèmes de gestion de bases de données : SQL, Oracle, MySQL et capacité à travailler en équipe et à collaborer avec différents domaines.",
      ],

      descriptions_fr: [
        "⚡J'ai étudié les sujets de base du génie logiciel comme les algorithmes, les SGBD et les systèmes d'exploitation.",
        "⚡J'ai également suivi des cours en HTML, CSS, Node.js, React, JavaScript, Cloud Computing et développement Front-end et Backend.",
        "⚡J'ai approfondi mes connaissances en systèmes de gestion de bases de données : SQL, Oracle et MySQL, ainsi que ma capacité à travailler en équipe.",
      ],

      descriptions_pt: [
        "⚡Estudei os fundamentos da engenharia de software, como algoritmos, sistemas de gestão de bases de dados e sistemas operativos.",
        "⚡Também frequentei cursos de HTML, CSS, Node.js, React, JavaScript, Cloud Computing e desenvolvimento Front-end e Backend.",
        "⚡Aprofundei os meus conhecimentos em sistemas de gestão de bases de dados: SQL, Oracle e MySQL, bem como a capacidade de trabalhar em equipa.",
      ],

      descriptions_en: [
        "⚡Studied fundamental software engineering topics such as algorithms, database management systems and operating systems.",
        "⚡Also studied HTML, CSS, Node.js, React, JavaScript, Cloud Computing and Front-end and Back-end development.",
        "⚡Developed knowledge of database management systems, including SQL, Oracle and MySQL, as well as teamwork and collaboration.",
      ],

      website_link: "https://www.st-michel.sn/",
    },

    {
      title: "Université Catholique de l'Afrique de l'Ouest (UCAO)",
      title_fr: "Université Catholique de l'Afrique de l'Ouest (UCAO)",
      title_pt: "Université Catholique de l'Afrique de l'Ouest (UCAO)",
      title_en: "Catholic University of West Africa (UCAO)",

      subtitle: "LICENCE PROFESSIONNELLE EN INFORMATIQUE DE GESTION",
      subtitle_fr: "LICENCE PROFESSIONNELLE EN INFORMATIQUE DE GESTION",
      subtitle_pt: "LICENCIATURA PROFISSIONAL EM INFORMÁTICA DE GESTÃO",
      subtitle_en:
        "PROFESSIONAL BACHELOR'S DEGREE IN MANAGEMENT INFORMATION SYSTEMS",

      logo_path: "1622120545040-removebg-preview.png",
      alt_name: "Institut Supérieur de Gestion Saint Michel",
      duration: "2020 - 2022",

      descriptions: [
        "⚡ J'ai étudié les sujets de base du génie logiciel comme les algorithmes, les SGBD, les systèmes d'exploitation, etc.",
        "⚡ En dehors de cela, j'ai appris les aspects fondamentaux du domaine de l’informatique de gestion, le programme intègre les nouveaux contextes reliés aux domaines des affaires électroniques et l’organisation des entreprises en réseaux informatiques, la gestion spécialisée de bases de données et le développement de sites web.",
        "⚡ Développement et implémentation d'applications Web en utilisant HTML, CSS et JavaScript et Implémentation de fonctionnalités back-end en utilisant PHP et MySQL.",
      ],

      descriptions_fr: [
        "⚡J'ai étudié les fondamentaux du génie logiciel, notamment les algorithmes, les systèmes de gestion de bases de données et les systèmes d'exploitation.",
        "⚡J'ai appris les fondamentaux de l'informatique de gestion, notamment le commerce électronique, l'organisation des entreprises en réseaux informatiques, la gestion des bases de données et le développement Web.",
        "⚡Développement et implémentation d'applications Web avec HTML, CSS et JavaScript, ainsi que de fonctionnalités Back-end avec PHP et MySQL.",
      ],

      descriptions_pt: [
        "⚡Estudei os fundamentos da engenharia de software, incluindo algoritmos, sistemas de gestão de bases de dados e sistemas operativos.",
        "⚡Aprendi os fundamentos da informática de gestão, incluindo comércio eletrónico, organização de empresas em redes informáticas, gestão de bases de dados e desenvolvimento Web.",
        "⚡Desenvolvimento e implementação de aplicações Web com HTML, CSS e JavaScript, bem como funcionalidades Back-end com PHP e MySQL.",
      ],

      descriptions_en: [
        "⚡Studied software engineering fundamentals, including algorithms, database management systems and operating systems.",
        "⚡Learned the fundamentals of management information systems, including e-commerce, business networking, database management and Web development.",
        "⚡Developed and implemented Web applications using HTML, CSS and JavaScript, as well as Back-end features using PHP and MySQL.",
      ],

      website_link: "https://www.st-michel.sn/",
    },
  ],
};

const certifications = {
  certifications: [
    // {
    //   logo_path: "stanford_logo.png",
    //   certificate_link:
    //     "",
    //   alt_name: "Stanford University",
    // },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  title_fr: "Expérience",
  title_pt: "Experiência",
  title_en: "Experience",

  subtitle: "Travail",
  subtitle_fr: "Expérience professionnelle",
  subtitle_pt: "Experiência profissional",
  subtitle_en: "Professional Experience",

  description:
    "En complément de mon parcours académique, je réalise régulièrement des projets pratiques en administration systèmes, réseaux informatiques et développement web. Cette démarche d'apprentissage continu me permet de renforcer mes compétences techniques, d'améliorer ma capacité d'analyse et de résoudre efficacement des problèmes dans des environnements réels.",

  description_fr:
    "En complément de mon parcours académique, je réalise régulièrement des projets pratiques en administration systèmes, réseaux informatiques et développement web. Cette démarche d'apprentissage continu me permet de renforcer mes compétences techniques, d'améliorer ma capacité d'analyse et de résoudre efficacement des problèmes dans des environnements réels.",

  description_pt:
    "Complementando o meu percurso académico, realizo regularmente projetos práticos em administração de sistemas, redes informáticas e desenvolvimento web. Esta aprendizagem contínua permite-me reforçar as minhas competências técnicas, melhorar a minha capacidade de análise e resolver problemas de forma eficaz.",

  description_en:
    "In addition to my academic background, I regularly work on practical projects in systems administration, computer networks and web development. This continuous learning approach helps me strengthen my technical skills, improve my analytical abilities and solve problems effectively.",

  header_image_path: "experience.svg",
  sections: [
    {
      title: "🚀Création et partage de contenu informatique",
      work: true,
      experiences: [
        {
          title: "💻 Création et partage de contenu informatique",
          title_fr: "💻 Création et partage de contenu informatique",
          title_pt: "💻 Criação e partilha de conteúdos informáticos",
          title_en: "💻 IT Content Creation and Sharing",

          company: "Facebook",
          company_url: "https://www.facebook.com/profile.php?id=61566801371695",
          logo_path: "facebook_logo.png",

          duration: "June 2026 - actuellement",
          duration_fr: "Juin 2026 - Aujourd'hui",
          duration_pt: "Junho de 2026 - Atualmente",
          duration_en: "June 2026 - Present",

          location: "Bissau",

          description:
            "Création et publication régulière de contenus autour de l'informatique, des systèmes et réseaux, de la cybersécurité, du développement web et des nouvelles technologies.",

          description_fr:
            "Création et publication régulière de contenus autour de l'informatique, des systèmes et réseaux, de la cybersécurité, du développement web et des nouvelles technologies. Cette activité me permet de partager mes connaissances et de développer ma présence professionnelle en ligne.",

          description_pt:
            "Criação e publicação regular de conteúdos sobre informática, sistemas e redes, cibersegurança, desenvolvimento web e novas tecnologias. Esta atividade permite-me partilhar os meus conhecimentos e desenvolver a minha presença profissional online.",

          description_en:
            "Regular creation and publication of content about IT, systems and networks, cybersecurity, web development and new technologies. This activity allows me to share my knowledge and develop my professional online presence.",

          color: "#0879bf",
        },

        {
          title: "👨‍💻 Explorez mon GitHub",
          company: "Github",
          company_url: "https://github.com/Adromane",
          logo_path: "github_logo.png",
          duration: "June 2026 - actuelment",
          location: "Bissau",
          description:
            "Sur GitHub, je présente mes projets et travaux pratiques dans le domaine de l’informatique, notamment en développement web, administration systèmes et réseaux. J’y partage mon code, mes expérimentations et différentes solutions techniques développées au cours de mon apprentissage et de mes expériences.",
          color: "#0879bf",
        },
        {
          title: "📸 Suivez-moi sur Instagram",
          company: "Instagram",
          company_url: "https://www.instagram.com/gomespatrickvieira",
          logo_path: "instagram_logo.png",
          duration: "June 2026 - actuelment",
          location: "Bissau",
          description:
            " 🌍Je partage mon parcours dans le domaine de l’informatique, notamment autour du développement web, des systèmes, des réseaux et des nouvelles technologies. Je publie également des contenus éducatifs, des conseils, mes apprentissages et différentes étapes de mon évolution professionnelle.",
          color: "#0879bf",
        },
        {
          title: "✨Linkedin",
          company: "linkedin",
          company_url: "https://www.linkedin.com/company/freecopy/about/",
          logo_path: "linkedin_logo.png",
          duration: "june 2026-actuelment",
          location: "Bissau",
          description:
            " 💻 Sur LinkedIn, je présente mon parcours professionnel, mes compétences et mes expériences dans le domaine de l’informatique. Je partage également mes projets, mes apprentissages et des contenus liés au développement web, à l’administration des systèmes et aux infrastructures réseau.",
          color: "#fc1f20",
        },
      ],
    },
    {
      title: "🎓 Stage professionnel",
      experiences: [
        {
          title: "Stagiaire — Service de Contrôle et Fiscalisation",
          company: "Administration des Ports de Guinée-Bissau (APGB)",
          company_url: "https://www.apgbports.com/?utm_source=chatgpt.com",
          logo_path: "apgb_logo.png",
          duration: "Juillet 2026 - Actuellement",
          location: "Av. Amílcar Cabral, Porto de Bissau, Bissau, Guiné-Bissau",
          description:
            "Dans le cadre de mon stage professionnel à l’Administration des Ports de Guinée-Bissau (APGB), j’intègre actuellement le Service de Contrôle et Fiscalisation, où je participe aux différentes activités liées au contrôle, au suivi et au traitement des informations relatives aux opérations portuaires.",
          color: "#0071C5",
        },
      ],
    },
    {
      title: "Volunteerships",
      experiences: [
        // {
        //   title: "Google Explore ML Facilitator",
        //   company: "Google",
        //   company_url: "https://about.google/",
        //   logo_path: "google_logo.png",
        //   duration: "June 2019 - April 2020",
        //   location: "Hyderabad, Telangana",
        //   description:
        //     "Mon apprentissage autodidacte m'a permis de maîtriser diverses technologies, notamment [liste des technologies ou outils pertinents]. Travailler de manière autonome m'a permis de développer une discipline personnelle, de résoudre des problèmes par moi-même et d'approfondir mon savoir-faire technique..",
        //   color: "#4285F4",
        // },
        // {
        //   title: "Microsoft Student Partner",
        //   company: "Microsoft",
        //   company_url: "https://www.microsoft.com/",
        //   logo_path: "microsoft_logo.png",
        //   duration: "Aug 2019 - May 2020",
        //   location: "Hyderabad, Telangana",
        //   description:
        //     "Microsoft Student Partner is a program for university students to lead the awareness and use of Cloud especially Azure tools in the development of their projects and startups. Under this program, I have organised hands on workshops and seminars to teach Cloud Computing concepts to students.",
        //   color: "#D83B01",
        // },
        // {
        //   title: "Mozilla Campus Captain",
        //   company: "Mozilla",
        //   company_url: "https://www.mozilla.org/",
        //   logo_path: "mozilla_logo.png",
        //   duration: "Oct 2019 - May 2020",
        //   location: "Kurnool, Andhra Pradesh",
        //   description:
        //     "My responsibility for this program was to create opensource environment in college and in the city. We have organised multiple hackathons on the problems collected by ordinary people from Kurnool city. We have build opensource community of our own college. The community is available at dsc_iiitdmk on github.",
        //   color: "#000000",
        // },
        // {
        //   title: "Developer Students Club Member",
        //   company: "DSC IIITDM Kurnool",
        //   company_url:
        //     "https://www.linkedin.com/company/developer-students-club-iiitdm-kurnool",
        //   logo_path: "dsc_logo.png",
        //   duration: "Jan 2018 - May 2020",
        //   location: "Kurnool, Andhra Pradesh",
        //   description:
        //     "We have well established developer club in college which is directly associated with Google Developers. We have developed many interdisciplinary projects under the membership of this club. We have organised workshops and activities on Android Application Development, Flutter and React JS.",
        //   color: "#0C9D58",
        // },
        // {
        //   title: "Developer Program Member",
        //   company: "Github",
        //   company_url: "https://github.com/",
        //   logo_path: "github_logo.png",
        //   duration: "July 2019 - PRESENT",
        //   location: "Work From Home",
        //   description:
        //     "I am actively contributing to many opensource projects. I have contributed to projects of organisations like Tensorflow, Uber, Facebook, Google, Scikit-learn, Kiwix, Sympy, Python, NVLabs, Fossasia, Netrack, Keras etc. These contributions include bug fixes, feature requests and formulating proper documentation for project.",
        //   color: "#181717",
        // },
      ],
    },
  ],
};

// Projets Page
const projectsHeader = {
  title: "Projets",
  description:
    "Ce projet reflète ma passion pour le développement et les réseaux informatiques. Il a été conçu pour résoudre un problème réel grâce à des technologies modernes, en alliant performance, sécurité et efficacité.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "",
  description: "",
  avatar_image_path: "",
};

const publications = {
  data: [
    // {
    //   id: "",
    //   name: "",
    //   createdAt: "",
    //   description: "",
    //   url:
    //     "",
    // },
    // {
    //   id: "",
    //   name: "",
    //   createdAt: "",
    //   description: "",
    //   url:
    //     "",
    // },
    // {
    //   id: "",
    //   name: "",
    //   createdAt: "",
    //   description: "",
    //   url:
    //     "",
    // },
    // {
    //   id: "",
    //   name: "",
    //   createdAt: "",
    //   description: "",
    //   url:
    //     "",
    // },
    // {
    //   id: "",
    //   name: "",
    //   createdAt: "",
    //   description:"",
    //   url:
    //     "",
    // },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "Gomes_vieira.png.png",
    description:
      "Je suis disponible sur presque tous les réseaux sociaux. Vous pouvez m'envoyer un message, je vous répondrai dans les 24 heures.",
  },
  blogSection: {
    title: "Blogs",
    subtitle:
      "Pour l'autonomisation fondamentale individuelle, j'aime écrire des leçons puissantes qui créent un impact sur chacun des lecteurs individuellement pour changer le cœur de leur personnage.",
    link: "https://blogs.ashutoshhathidara.com/",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Adresse",
    subtitle: "Missira, Bissau",
    locality: "Kanodar",
    country: "GB",
    region: "Bissau",
    postalCode: "385520",
    streetAddress: "Ambavadi vas",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.app.goo.gl/szRVH33Qozp5KmaD6",
  },
  phoneSection: {
    title: "Numéro de telefone",
    subtitle: "+245 957 438 837",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
