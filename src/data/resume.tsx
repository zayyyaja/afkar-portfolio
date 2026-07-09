import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";


export const DATA = {
  name: "Imtiyazul Afkar",
  initials: "DV",
  url: "https://dillion.io",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "Pengembang Perangkat Lunak yang beralih menjadi Pengusaha. Saya suka membangun sesuatu dan membantu orang. Sangat aktif di Twitter.",
  summary:
    "Kerap disapa Afkar, saya adalah siswa SMK yang senang mengeksplorasi hal baru melalui kompetisi dan proyek. Bagi saya, setiap pengalaman adalah kesempatan untuk belajar, berkembang, dan membangun keterampilan agar dapat memberikan manfaat bagi orang lain.",
  avatarUrl: "/profile-portrait.jpeg",
  skills: [
    { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB", mass: 1 },
    { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/000000", mass: 2 },
    { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6", mass: 2 },
    { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E", mass: 1 },
    { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933", mass: 2 },
    { name: "Express.js", icon: "https://cdn.simpleicons.org/express/000000", mass: 1 },
    { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB", mass: 1 },
    { name: "R", icon: "https://cdn.simpleicons.org/r/276DC3", mass: 1 },
    { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1", mass: 2 },
    { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1", mass: 2 },
    { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/3FCF8E", mass: 2 },
    { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED", mass: 2 },
    { name: "Ubuntu", icon: "https://cdn.simpleicons.org/ubuntu/E95420", mass: 2 },
    { name: "HTML", icon: "https://cdn.simpleicons.org/html5/E34F26", mass: 1 },
    { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4", mass: 3 },
    { name: "GSAP", icon: "https://cdn.simpleicons.org/gsap/88CE02", mass: 3 },
    { name: "Figma", icon: "https://cdn.simpleicons.org/figma/F24E1E", mass: 3 },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Beranda" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "hello@example.com",
    tel: "+123456789",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/zayyyaja",
        icon: Icons.github,
        navbar: true,
      },

      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/zay.afkar/",
        icon: Icons.linkedin,

        navbar: true,
      },
      Threads: {
        name: "X",
        url: "https://www.threads.com/zay.afkar/",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Kirim Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Kredit Motor",
      href: "https://kredit-motor.vercel.app/",
      badges: [],
      location: "Remote",
      title: "Pengembang Fullstack",
      logoUrl: "/Kredit-Motor.png",
      start: "Mei 2026",
      end: "Juni 2026",
      description:
        "Membangun situs web manajemen kredit sepeda motor sebagai bagian dari praktik Uji Kompetensi Keahlian (UKK) Basis Data, berdasarkan Project Data Model (PDM) untuk mengelola alur kredit dari pengajuan hingga pengiriman ke konsumen.",
    },
    {
      company: "SPMB",
      badges: [],
      href: "https://spmb.smktibazma.sch.id/",
      location: "Remote",
      title: "Pengembang Backend",
      logoUrl: "/spmb.jpeg",
      start: "Sep 2025",
      end: "Okt 2025",
      description:
        "Membangun sistem situs web penerimaan siswa baru untuk merampingkan proses pendaftaran siswa baru untuk SMK TI Bazma. Dirancang untuk transparansi dan kemudahan penggunaan, memungkinkan calon siswa mendaftar dan melacak status penerimaan mereka secara online.",
    },
    {
      company: "E-Sesama",
      href: "https://nvidia.com/",
      badges: [],
      location: "Santa Clara, CA",
      title: "Pengembang Backend",
      logoUrl: "/sesama.jpeg",
      start: "Januari 2020",
      end: "April 2020",
      description:
        "Mengembangkan platform manajemen data penerima manfaat menggunakan Laravel Blade untuk merekam dan melacak penerima bantuan sosial hingga 1.000+ individu dengan lebih cepat dan akurat.",
    },
  ],
  education: [
    {
      school: "SMK TI BAZMA",
      href: "https://smktibazma,sch.id",
      degree: "Sistem Informasi, Jaringan dan Aplikasi - SIJA",
      logoUrl: "/logo.webp",
      start: "2023",
      end: "Sekarang",
    },
  ],
  projects: [
    {
      title: "Belajar Pemrograman dengan Python",
      href: "https://bit.ly/3Pec7MI",
      dates: "Mei 2025 - Juni 2025",
      active: true,
      description:
        "Menyelesaikan kursus pemrograman Python tingkat pemula, mendapatkan pengetahuan dasar tentang sintaks Python, logika pemrograman, dan pemecahan masalah dasar melalui latihan praktik.",
      technologies: [
        "Python",
        "Dicoding",
        "Pemula",
        "Nasional",
      ],
      links: [
        {
          type: "Sertifikat",
          href: "https://bit.ly/3Pec7MI",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/Dicoding.png",
      video:
        "",
    },
    {
      title: "Asean Data Science Explorer",
      href: "https://drive.google.com/file/d/1PJNeNc-OvUmkYyNuhobrQUyd1SaZDSkv/view?usp=sharing",
      dates: "Juni 2025",
      active: true,
      description:
        "Mengembangkan Chatbot Dukungan Pelanggan AI yang secara otomatis merespons tiket dukungan pelanggan menggunakan model GPT terbaru.",
      technologies: [
        "Data Science",
        "Analitik",
        "SAPL",
      ],
      links: [
        {
          type: "Sertifikat",
          href: "https://drive.google.com/file/d/1PJNeNc-OvUmkYyNuhobrQUyd1SaZDSkv/view?usp=sharing",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/ASEAN.png",
      video:
        "",
    },
    {
      title: "Fundamental R Untuk Ilmu Data",
      href: "https://bit.ly/3Pec7MI",
      dates: "Maret 2025",
      active: true,
      description:
        "Menyelesaikan kursus pemrograman R untuk ilmu data, mencakup manipulasi data dan visualisasi.",
      technologies: [
        "R",
        "DQLab",
        "Pemula",
        "Nasional",
      ],
      links: [
        {
          type: "Sertifikat",
          href: "https://bit.ly/3Pec7MI",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Kode Sumber",
          href: "https://github.com/magicuidesign/magicui",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/DQlab.png",
      video: "",
    },
    {
      title: "30 Hari Kode Maraton",
      href: "http://bit.ly/4wrlkC2",
      dates: "Januari 2025",
      active: true,
      description:
        "Menyelesaikan maraton koding intensif selama 30 hari yang mencakup konsep pemrograman dasar hingga menengah.",
      technologies: [
        "Python",
        "30 Hari",
        "Pemula",
        "Menengah",
      ],
      links: [
        {
          type: "Pelatihan",
          href: "http://bit.ly/4wrlkC2",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Kode Sumber",
          href: "http://bit.ly/4wrlkC2",

        },
      ],
      image: "/30days.png",
      video: "",
    },

  ],
  hackathons: [
    {
      title: "Hack Western 5",
      dates: "23 - 25 November 2018",
      location: "London, Ontario",
      description:
        "Mengembangkan aplikasi seluler yang memberikan cerita pengantar tidur kepada anak-anak menggunakan augmented reality.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "Hack The North",
      dates: "14 - 16 September 2018",
      location: "Waterloo, Ontario",
      description:
        "Mengembangkan aplikasi seluler yang menyiarkan acara-acara kampus kepada semua mahasiswa secara waktu nyata.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "FirstNet Public Safety Hackathon",
      dates: "23 - 24 Maret 2018",
      location: "San Francisco, California",
      description:
        "Mengembangkan aplikasi seluler yang mengomunikasikan data medis korban dari dalam ambulans kepada dokter di rumah sakit.",
      icon: "public",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/firstnet.png",
      links: [],
    },
    {
      title: "DeveloperWeek Hackathon",
      dates: "3 - 4 Februari 2018",
      location: "San Francisco, California",
      description:
        "Mengembangkan aplikasi web yang mengagregasi data media sosial terkait mata uang kripto dan memprediksi harga masa depan.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/developer-week.jpg",
      links: [
        {
          title: "Github",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/cryptotrends/cryptotrends",
        },
      ],
    },
    {
      title: "HackDavis",
      dates: "20 - 21 Januari 2018",
      location: "Davis, California",
      description:
        "Mengembangkan aplikasi seluler yang mengalokasikan jatah emisi karbon harian kepada pengguna untuk beralih ke lingkungan yang berkelanjutan.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-davis.png",
      win: "Best Data Hack",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2018/white.svg",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/my6footprint",
        },
        {
          title: "ML",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/my6footprint-machine-learning",
        },
        {
          title: "iOS",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/CarbonWallet",
        },
        {
          title: "Server",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/wallet6-server",
        },
      ],
    },
    {
      title: "ETH Waterloo",
      dates: "13 - 15 Oktober 2017",
      location: "Waterloo, Ontario",
      description:
        "Mengembangkan aplikasi blockchain bagi dokter dan apoteker untuk melakukan transaksi tanpa kepercayaan dan mencegah overdosis pada pasien.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/eth-waterloo.png",
      links: [
        {
          title: "Organization",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ethdocnet",
        },
      ],
    },
    {
      title: "Hack The North",
      dates: "15 - 17 September 2017",
      location: "Waterloo, Ontario",
      description:
        "Mengembangkan aplikasi realitas virtual yang memungkinkan pengguna melihat diri mereka sendiri dari sudut pandang orang ketiga.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Sumber Streamer",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/htn2017",
        },
        {
          title: "Sumber Klien",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/RTSPClient",
        },
      ],
    },
    {
      title: "Hack The 6ix",
      dates: "26 - 27 Agustus 2017",
      location: "Toronto, Ontario",
      description:
        "Mengembangkan platform terbuka bagi orang-orang yang mengirimkan barang ke tempat yang sama untuk menggabungkan biaya pengiriman dan menghemat uang.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-6ix.jpg",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ShareShip/ShareShip",
        },
        {
          title: "Situs Web",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://share-ship.herokuapp.com/",
        },
      ],
    },
    {
      title: "Stupid Hack Toronto",
      dates: "23 Juli 2017",
      location: "Toronto, Ontario",
      description:
        "Mengembangkan ekstensi Chrome yang melacak profil Facebook mana saja yang telah Anda kunjungi dan segera mengirimkan pesan ke pacar Anda jika Anda mengunjungi halaman gadis lain.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/stupid-hackathon.png",
      links: [
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/nsagirlfriend/nsagirlfriend",
        },
      ],
    },
    {
      title: "Global AI Hackathon - Toronto",
      dates: "23 - 25 Juni 2017",
      location: "Toronto, Ontario",
      description:
        "Mengembangkan pustaka Python yang dapat diimpor ke permainan Python mana pun dan mengubah tingkat kesulitan permainan berdasarkan emosi pemain secara waktu nyata. Menggunakan OpenCV dan kamera web untuk pengenalan wajah, dan Model Pembelajaran Mesin kustom yang dilatih dari Dataset Emosi Kaggle. Memenangkan juara 1 di Global AI Hackathon.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/global-ai-hackathon.jpg",
      win: "Juara 1",
      links: [
        {
          title: "Artikel",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://syncedreview.com/2017/06/26/global-ai-hackathon-in-toronto/",
        },
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/TinySamosas/",
        },
      ],
    },
    {
      title: "McGill AI for Social Innovation Hackathon",
      dates: "17 - 18 Juni 2017",
      location: "Montreal, Quebec",
      description:
        "Mengembangkan alat penganalisis ekspresi mikro wajah secara waktu nyata menggunakan AI.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/ai-for-social-good.jpg",
      links: [],
    },
    {
      title: "Open Source Circular Economy Days Hackathon",
      dates: "10 Juni 2017",
      location: "Toronto, Ontario",
      description:
        "Mengembangkan antarmuka admin kustom untuk perusahaan rintisan limbah makanan Genecis untuk mengelola data mereka dan memberikan analitik.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/open-source-circular-economy-days.jpg",
      win: "Juara 1",
      links: [
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/genecis",
        },
      ],
    },
    {
      title: "Make School's Student App Competition 2017",
      dates: "19 - 21 Mei 2017",
      location: "Internasional",
      description: "Menyempurnakan PocketDoc dan mengirimkannya ke kompetisi daring.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      win: "Top 10 Finalis | Apresiasi",
      links: [
        {
          title: "Artikel Medium",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "YouTube",
          icon: <Icons.youtube className="h-4 w-4" />,
          href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
        },
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "HackMining",
      dates: "12 - 14 Mei 2017",
      location: "Toronto, Ontario",
      description: "Mengembangkan jaringan saraf tiruan untuk mengoptimalkan proses pertambangan.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-mining.png",
      links: [],
    },
    {
      title: "Waterloo Equithon",
      dates: "5 - 7 Mei 2017",
      location: "Waterloo, Ontario",
      description:
        "Mengembangkan Pocketdoc, aplikasi di mana Anda mengambil gambar luka fisik, dan aplikasi tersebut mengembalikan solusi atau penyembuhan umum untuk cedera atau penyakit tersebut.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/waterloo-equithon.png",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "YouTube",
          icon: <Icons.youtube className="h-4 w-4" />,
          href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
        },
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "SpaceApps Waterloo",
      dates: "28 - 30 April 2017",
      location: "Waterloo, Ontario",
      description:
        "Mengembangkan Earthwatch, sebuah aplikasi web yang memungkinkan pengguna di dalam pesawat untuk secara virtual melihat tempat-tempat penting tentang dunia di bawah mereka.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/space-apps.png",
      links: [
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/earthwatch",
        },
      ],
    },
    {
      title: "MHacks 9",
      dates: "24 - 26 Maret 2017",
      location: "Ann Arbor, Michigan",
      description:
        "Mengembangkan Super Graphic Air Traffic, sebuah situs web VR yang dibuat untuk memperkenalkan orang-orang ke dunia pengendali lalu lintas udara.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/mhacks-9.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/threejs-planes",
        },
      ],
    },
    {
      title: "StartHacks I",
      dates: "4 - 5 Maret 2017",
      location: "Waterloo, Ontario",
      description:
        "Mengembangkan Recipic, aplikasi seluler yang memungkinkan Anda mengambil gambar bahan-bahan di sekitar rumah Anda, mengenalinya dengan ClarifAI, dan menyarankan resep.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/starthacks.png",
      win: "Juara 1",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Sumber (Seluler)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-ionic",
        },
        {
          title: "Sumber (Server)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-rails",
        },
      ],
    },
    {
      title: "QHacks II",
      dates: "3 - 5 Februari 2017",
      location: "Kingston, Ontario",
      description:
        "Mengembangkan permainan seluler yang memungkinkan perburuan buronan se-kota dengan lobi acak.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/qhacks.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Sumber (Seluler)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/human-huntr-react-native",
        },
        {
          title: "Sumber (API)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/human-huntr-rails",
        },
      ],
    },
    {
      title: "Terrible Hacks V",
      dates: "26 November 2016",
      location: "Waterloo, Ontario",
      description:
        "Mengembangkan tiruan Windows 11 dengan pemberitahuan dan fungsionalitas yang menarik.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/terrible-hacks-v.png",
      links: [
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/TerribleHacks2016-Windows11",
        },
      ],
    },
    {
      title: "Portal Hackathon",
      dates: "29 Oktober 2016",
      location: "Kingston, Ontario",
      description:
        "Mengembangkan widget internal untuk mengunggah tugas menggunakan aplikasi portal Waterloo.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/portal-hackathon.png",
      links: [
        {
          title: "Kode Sumber",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/UWPortalSDK/crowmark",
        },
      ],
    },
  ],
  competitionJourney: [
    {
      id: "comp-1",
      year: "2026",
      competition: "Kompetisi UI/UX Nasional ISINDO",
      organizer: "Universitas Machung",
      role: "Desainer UI/UX Utama",
      achievement: "Juara 2",
      duration: "19 Juni 2026",
      location: "Malang (Daring)",
      summary: "Berkompetisi secara nasional melawan 15 tim finalis lainnya, diselenggarakan oleh Fakultas Teknologi & Desain, Universitas Ma Chung.",
      learnings: "Saya belajar bagaimana mengelola hierarki visual dalam kanvas tanpa batas dan secara signifikan meningkatkan pemahaman saya tentang pola desain antarmuka spasial.",
      gallery: [
        "/isindo.png"
      ],
      projectLink: "https://example.com/project",
      order: 1
    },
    {
      id: "comp-2",
      year: "2026",
      competition: "Kompetisi Esai Nasional ACCENT",
      organizer: "Prodi Akuntansi, Universitas Islam Indonesia (FEB UII)",
      role: "Penulis Esai",
      achievement: "Top 10 Finalis",
      duration: "18 April 2026",
      location: "Yogyakarta",
      summary: "Berkompetisi secara nasional melawan 400+ peserta dari ratusan sekolah di seluruh Indonesia.",
      learnings: "Maju ke daftar Top 10 finalis setelah menulis esai tentang tren yang muncul di bidang akuntansi, menunjukkan pemikiran analitis dan keterampilan menulis kritis.",
      gallery: [
        "/accent.png"
      ],
      projectLink: "https://example.com/project",
      order: 2
    },
    {
      id: "comp-3",
      year: "2026",
      competition: "Kompetisi UI/UX Nasional WiseInnovera",
      organizer: "Universitas Widyatama",
      role: "Ketua Tim",
      achievement: "Top 5 Finalis",
      duration: "Februari 2026",
      location: "Bandung, Indonesia",
      summary: "Berkompetisi secara nasional melawan 40 tim peserta, diselenggarakan oleh Universitas Widyatama.",
      learnings: "Meningkatkan keterampilan kerja tim dan mempelajari cara membangun aplikasi yang sangat dioptimalkan di bawah tenggat waktu yang ketat.",
      gallery: [
        "/wiseinnovera.JPG"
      ],
      projectLink: "https://example.com/project",
      order: 3
    },
    {
      id: "comp-4",
      year: "2026",
      competition: "Kompetisi UI/UX Nasional Transpac",
      organizer: "PT. Traspac",
      role: "Desainer UI/UX",
      achievement: "Desainer UI/UX",
      duration: "Jan 2026",
      location: "Bogor, Indonesia (Daring)",
      summary: "Berkompetisi secara nasional melawan 100+ peserta dari sekolah di seluruh Indonesia, diselenggarakan oleh PT.Traspac.",
      learnings: "Mendalami Pengalaman Pengguna secara spesifik dan mempelajari cara membangun desain yang berorientasi pada pengguna.",
      gallery: [
        "/traspac.png"
      ],
      projectLink: "https://example.com/project",
      order: 4
    },
    {
      id: "comp-5",
      year: "2025",
      competition: "Kompetisi Minicase COMPFEST",
      organizer: "Fakultas Ilmu Komputer, Universitas Indonesia",
      role: "Peserta",
      achievement: "Top 10 Tim",
      duration: "Sep 2025",
      location: "Bogor, Indonesia (Daring)",
      summary: "Berpartisipasi dalam Kompetisi Kasus Mini, menganalisis tantangan bisnis dunia nyata dan mempresentasikan solusi strategis. Memperkuat pemikiran kritis dan pemecahan masalah saya.",
      learnings: "Menerapkan pemecahan masalah yang terstruktur pada tantangan bisnis nyata dan meningkatkan pemikiran kritis serta pengambilan keputusan berbasis data.",
      gallery: [
        "/minicase.png"
      ],
      projectLink: "https://example.com/project",
      order: 5
    }
  ],
} as const;
