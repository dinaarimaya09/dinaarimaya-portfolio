
// ======================================================
// DATA PORTFOLIO
// Semua informasi website diatur melalui file ini.
// Teks bilingual menggunakan L("Bahasa Indonesia", "English").
// Data kosong ("") atau array kosong ([]) akan disembunyikan.
// ======================================================


// ------------------------------------------------------
// 1. FUNGSI BANTUAN BAHASA
// ------------------------------------------------------

const L = (id, en) => ({ id, en });

const TBA = L(
  "[Lengkapi data ini]",
  "[Add this information]"
);


// ------------------------------------------------------
// 2. DATA UTAMA PORTFOLIO
// ------------------------------------------------------

const DATA = {


  // ====================================================
  // A. PROFIL PRIBADI
  // ====================================================

  profile: {
    name: "DINA ARIMAYA PUTRI",
    initials: "DAP",

    title: "Full-Stack Web Developer",

    intro: L(
      "Saya membangun aplikasi web modern, memastikan kualitas perangkat lunak melalui pengujian, serta mengembangkan solusi berbasis kecerdasan buatan untuk menyelesaikan permasalahan nyata.",
      "I build modern web applications, ensure software quality through testing, and develop AI-powered solutions to solve real-world problems."
    ),

    // Foto profil
    // Isi dengan lokasi file foto, contoh: "assets/profile.jpg"
    photo: "",

    // CV dalam dua bahasa
    cv: {
      id: "assets/cv-id.pdf",
      en: "assets/cv-en.pdf"
    },

    // Status ketersediaan untuk kesempatan kerja/magang
    available: true,

    // Statistik singkat pada halaman utama
    stats: {
      gpa: "3.82 / 4.00",
      projects: "",
      years: "2",
      tech: ""
    }
  },


  // ====================================================
  // B. MEDIA SOSIAL DAN KONTAK
  // ====================================================

  social: {
    GitHub: "https://github.com/dinaarimaya",
    LinkedIn: "https://www.linkedin.com/in/dinaarimaya",
    Email: "arimayadina3@gmail.com",
    Instagram: "https://www.instagram.com/dinaarimayaa"
  },

  // Endpoint formulir kontak.
  // Contoh: https://formspree.io/f/xxxxxxx
  formEndpoint: "",


  // ====================================================
  // C. TENTANG SAYA (ABOUT)
  // ====================================================

  about: {

    text: L(
      "Saya mahasiswa S1 Teknik Informatika di Universitas Negeri Malang, Fakultas Teknik, Prodi S1 Teknik Informatika yang berfokus pada pengembangan web full-stack, rekayasa perangkat lunak, dan kecerdasan buatan. Saya terbiasa memecah masalah menjadi bagian kecil dan mempelajari teknologi baru sesuai kebutuhan.",
      "I am an Informatics Engineering undergraduate at Universitas Negeri Malang, Faculty of Engineering, focusing on full-stack web development, software engineering, and AI. I break problems into small parts and learn new technology as the work requires."
    ),

    // Informasi singkat yang ditampilkan di bagian About
    highlights: [
        [
            L("Pendidikan", "Education"),
            L("S1 Teknik Informatika", "BSc in Informatics Engineering")
        ],

        [
            L("Minat utama", "Main Interest"),
            L("Full-Stack Web Development", "Full-Stack Web Development")
        ],

        [
            L("Fokus saat ini", "Current Focus"),
            L("Pengembangan Aplikasi Web dan Kecerdasan Buatan", "Web Development and Artificial Intelligence")
        ],

        [
            L("Tujuan karier", "Career Goal"),
            L("Terus mengembangkan kemampuan di bidang teknologi dan pengembangan perangkat lunak", "Continuously developing skills in technology and software development")
        ]
    ],

    // Kutipan pribadi
    quote: L(
      "Teknologi yang baik dimulai dari masalah yang benar-benar dipahami.",
      "Good technology starts from a problem that is truly understood."
    )

  },


  // ====================================================
  // D. KEMAMPUAN TEKNIS (SKILLS)
  // ====================================================

  skills: {

    // Bahasa pemrograman
    "Programming": [
      "JavaScript",
      "Python",
      "PHP",
      "Java"
    ],

    // Pengembangan tampilan website
    "Frontend Development": [
      "HTML5",
      "CSS3",
      "React.js"
    ],

    // Pengembangan sisi server
    "Backend Development": [
      "Laravel"
    ],

    // Pengelolaan basis data
    "Database": [
      "SQL",
      "MySQL",
      "PostgreSQL",
      "Supabase"
    ],

    // Kecerdasan buatan dan pembelajaran mesin
    "AI & Machine Learning": [
      "Machine Learning",
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Large Language Models (LLM)",
      "Retrieval-Augmented Generation (RAG)"
    ],

    // Tools untuk pengembangan dan desain
    "Tools & Design": [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Figma"
    ]

  },


  // Teknologi yang sedang dipelajari
  // Contoh: ["TypeScript", "Tailwind CSS"]
  learning: [],


  // ====================================================
  // E. PENGALAMAN (EXPERIENCE)
  // ====================================================

  // Format:
  // {
  //   title: "Nama kegiatan/perusahaan",
  //   role: "Posisi",
  //   period: "Periode",
  //   desc: L("Deskripsi Indonesia", "English description"),
  //   points: [
  //     L("Kontribusi 1", "Contribution 1")
  //   ],
  //   skills: ["Skill 1", "Skill 2"]
  // }

  
    experience: [
    {
        title: "BMKG Juanda",
        role: L("Praktik Kerja Lapangan", "Internship"),
        period: "2022",

        desc: L(
        "Melaksanakan praktik kerja lapangan dengan membantu pengelolaan data harian, rekapitulasi data historis, pengarsipan dokumen, serta pembuatan desain sederhana untuk konten ramalan cuaca.",
        "Completed an internship assisting with daily data management, historical data compilation, document archiving, and creating simple designs for weather forecast content."
        ),

        points: [
        L(
            "Melakukan input data harian dan rekapitulasi data historis selama lima tahun.",
            "Entered daily data and compiled five years of historical data."
        ),
        L(
            "Memeriksa data untuk mengurangi kesalahan pencatatan dan pelaporan.",
            "Checked data to reduce recording and reporting errors."
        ),
        L(
            "Menyelesaikan rekapitulasi data sesuai target dan waktu yang ditentukan.",
            "Completed data compilation according to assigned targets and deadlines."
        ),
        L(
            "Mengelola dokumen dan arsip digital agar tersusun rapi.",
            "Organized documents and digital archives."
        ),
        L(
            "Membuat desain sederhana untuk postingan ramalan cuaca menggunakan Canva.",
            "Created simple designs for weather forecast posts using Canva."
        )
        ],

        skills: [
        "Data Entry",
        "Data Processing",
        "Document Management",
        "Canva",
        "Attention to Detail"
        ]
    }
    ],



  // ====================================================
  // F. PENDIDIKAN (EDUCATION)
  // ====================================================


    education: [
    {
        title: "Universitas Negeri Malang",

        role: L(
        "S1 Teknik Informatika, Fakultas Teknik",
        "BSc in Informatics Engineering, Faculty of Engineering"
        ),

        period: "2024 – 2028",

        desc: L(
        "Mahasiswa Teknik Informatika dengan minat pada pengembangan perangkat lunak, pengembangan web, dan kecerdasan buatan. Mata kuliah relevan: Algoritma dan Pemrograman, Basis Data, Pemrograman Web, Rekayasa Perangkat Lunak, Pemrograman Lanjut, Sistem Informasi, Sistem Cerdas, dan Pemrosesan Bahasa Alami.",
        "Informatics Engineering student interested in software development, web development, and artificial intelligence. Relevant coursework: Algorithms and Programming, Database Systems, Web Programming, Software Engineering, Advanced Programming, Information Systems, Intelligent Systems, and Natural Language Processing."
        )
    }
    ],



  // ====================================================
  // G. PENGALAMAN ORGANISASI (ORGANIZATION)
  // ====================================================

  
  // ====================================================
  // G. PENGALAMAN ORGANISASI (ORGANIZATION)
  // ====================================================

  organization: [
    // HMD TEI - 2025
    {
      title: "Himpunan Mahasiswa Departemen Teknik Elektro dan Informatika",
      role: L(
        "Anggota Divisi Sosial Kemasyarakatan",
        "Social and Community Affairs Division Member"
      ),
      period: "2025",

      desc: L(
        "Menjadi bagian dari Divisi Sosial Kemasyarakatan dan terlibat dalam kegiatan sosial serta pengabdian masyarakat yang diselenggarakan oleh himpunan.",
        "Joined the Social and Community Affairs Division and participated in social and community service activities organized by the student association."
      ),

      points: [
        L(
          "Mempelajari proses perencanaan dan pelaksanaan kegiatan sosial dan pengabdian masyarakat.",
          "Learned about the planning and implementation of social and community service activities."
        ),
        L(
          "Bekerja sama dengan anggota divisi dalam mempersiapkan dan menjalankan kegiatan.",
          "Worked with division members to prepare and carry out activities."
        ),
        L(
          "Membantu pelaksanaan kegiatan sesuai dengan tugas dan tanggung jawab yang diberikan.",
          "Assisted in carrying out activities according to assigned tasks and responsibilities."
        )
      ],

      skills: [
        "Teamwork",
        "Communication",
        "Adaptability"
      ]
    },

    // HMD TEI - 2026
    {
      title: "Himpunan Mahasiswa Departemen Teknik Elektro dan Informatika",
      role: L(
        "Ketua Divisi Sosial Kemasyarakatan",
        "Head of Social and Community Affairs Division"
      ),
      period: "2026 (Januari – November)",

      desc: L(
        "Bertanggung jawab dalam mengarahkan dan mengoordinasikan anggota Divisi Sosial Kemasyarakatan dalam menjalankan kegiatan sosial dan pengabdian masyarakat.",
        "Responsible for guiding and coordinating members of the Social and Community Affairs Division in carrying out social and community service activities."
      ),

      points: [
        L(
          "Mengarahkan dan membagi tugas anggota divisi sesuai kebutuhan kegiatan.",
          "Guided and assigned tasks to division members based on activity needs."
        ),
        L(
          "Bekerja sama dengan anggota dalam mempersiapkan dan melaksanakan program kerja divisi.",
          "Worked closely with members to prepare and carry out the division's programs."
        ),
        L(
          "Mengoordinasikan pelaksanaan kegiatan serta membantu menyelesaikan kendala yang muncul selama kegiatan berlangsung.",
          "Coordinated activities and helped address issues that arose during implementation."
        ),
        L(
          "Menjaga komunikasi dan kerja sama antaranggota agar kegiatan berjalan dengan baik.",
          "Maintained communication and teamwork among members to ensure activities ran smoothly."
        )
      ],

      skills: [
        "Leadership",
        "Teamwork",
        "Communication",
        "Coordination",
        "Problem Solving"
      ]
    },

    // BEM FT UM - Kabinet Pradana Tara 2027
    {
      title: "Badan Eksekutif Mahasiswa Fakultas Teknik Universitas Negeri Malang",
      role: L(
        "Sekretaris Umum | Kabinet Pradana Tara 2027",
        "General Secretary | Pradana Tara Cabinet 2027"
      ),
      period: "Desember 2026 – Sekarang",

      desc: L(
        "Bertanggung jawab dalam mengelola administrasi dan kesekretariatan organisasi untuk mendukung kelancaran kegiatan serta pelaksanaan program kerja BEM FT UM.",
        "Responsible for managing organizational administration and secretarial tasks to support the activities and programs of BEM FT UM."
      ),

      points: [
        L(
          "Mengelola surat-menyurat dan kebutuhan administrasi organisasi.",
          "Managed organizational correspondence and administrative needs."
        ),
        L(
          "Menyusun, mengelola, dan mengarsipkan dokumen organisasi.",
          "Prepared, managed, and archived organizational documents."
        ),
        L(
          "Menyusun notulensi dan mendokumentasikan hasil rapat.",
          "Prepared meeting minutes and documented meeting outcomes."
        ),
        L(
          "Mengoordinasikan kebutuhan administrasi bersama pengurus dan kementerian terkait.",
          "Coordinated administrative needs with board members and relevant departments."
        ),
        L(
          "Membantu memastikan administrasi organisasi tersusun dengan rapi dan mudah diakses.",
          "Helped ensure organizational documents were well-organized and accessible."
        )
      ],

      skills: [
        "Administration",
        "Document Management",
        "Communication",
        "Coordination",
        "Time Management"
      ]
    }
  ],



  // ====================================================
  // H. KEPEMIMPINAN (LEADERSHIP)
  // ====================================================

  
  // ====================================================
  // H. KEPEMIMPINAN (LEADERSHIP)
  // ====================================================

  leadership: [
    // IT Care & Konser Amal - 2025
    {
      title: "IT Care & Konser Amal",
      role: L(
        "Ketua Pelaksana",
        "Project Leader"
      ),
      period: "2025",

      desc: L(
        "Memimpin perencanaan dan pelaksanaan kegiatan sosial IT Care dan Konser Amal dengan mengoordinasikan panitia dari berbagai divisi untuk memastikan kegiatan berjalan sesuai rencana.",
        "Led the planning and execution of IT Care and Charity Concert by coordinating committee members across different divisions to ensure both events ran as planned."
      ),

      points: [
        L(
          "Mengoordinasikan panitia dan membagi tugas sesuai tanggung jawab masing-masing divisi.",
          "Coordinated committee members and assigned tasks based on each division's responsibilities."
        ),
        L(
          "Menyusun rencana kegiatan, jadwal pelaksanaan, dan kebutuhan anggaran.",
          "Prepared event plans, schedules, and budget requirements."
        ),
        L(
          "Memantau persiapan dan pelaksanaan kegiatan serta membantu menangani kendala yang muncul.",
          "Monitored event preparations and execution while helping address issues that arose."
        ),
        L(
          "Menjalin komunikasi dan menjaga kerja sama dengan anggota panitia serta pihak yang terlibat.",
          "Maintained communication and collaboration with committee members and other involved parties."
        )
      ],

      skills: [
        "Leadership",
        "Team Coordination",
        "Event Planning",
        "Communication",
        "Time Management"
      ]
    },

    // PPK ORMAWA - 2026
    {
      title: "PPK ORMAWA",
      role: L(
        "Ketua Pelaksana",
        "Project Leader"
      ),
      period: "2026",

      desc: L(
        "Memimpin tim dalam persiapan dan pelaksanaan program PPK ORMAWA, sebuah kompetisi penguatan kapasitas organisasi kemahasiswaan tingkat nasional. Tim berhasil masuk dalam 10 besar tingkat Universitas Negeri Malang.",
        "Led the team in preparing and carrying out a PPK ORMAWA program, a national-level student organization development competition. The team was selected among the Top 10 at Universitas Negeri Malang."
      ),

      points: [
        L(
          "Mengoordinasikan anggota tim dalam mempersiapkan kebutuhan program dan kompetisi.",
          "Coordinated team members in preparing the program and competition requirements."
        ),
        L(
          "Membagi tugas dan memantau perkembangan pekerjaan masing-masing anggota.",
          "Assigned tasks and monitored each member's progress."
        ),
        L(
          "Mengarahkan diskusi dan memastikan persiapan tim berjalan sesuai rencana.",
          "Guided discussions and ensured the team's preparation stayed on track."
        ),
        L(
          "Mendampingi tim selama proses persiapan hingga tahapan seleksi tingkat universitas.",
          "Supported the team throughout the preparation process and university-level selection."
        )
      ],

      skills: [
        "Leadership",
        "Team Coordination",
        "Project Planning",
        "Communication",
        "Problem Solving"
      ]
    },

    // Edvora.fun - 2026
    {
      title: "Edvora.fun",
      role: L(
        "Project Manager",
        "Project Manager"
      ),
      period: "2026",

      desc: L(
        "Mengelola proyek pengembangan platform pembelajaran dan latihan UTBK berbasis web untuk siswa kelas 12 SMA sebagai bagian dari proyek mata kuliah Big Data.",
        "Managed the development of a web-based UTBK learning and practice platform for 12th-grade high school students as part of a Big Data course project."
      ),

      points: [
        L(
          "Mengoordinasikan anggota tim selama proses pengembangan proyek.",
          "Coordinated team members throughout the project development process."
        ),
        L(
          "Membantu menyusun rencana kerja dan membagi tugas sesuai tanggung jawab masing-masing anggota.",
          "Helped prepare the work plan and assign tasks according to each member's responsibilities."
        ),
        L(
          "Memantau perkembangan pengerjaan dan memastikan fitur dikembangkan sesuai kebutuhan proyek.",
          "Monitored development progress and ensured features were built according to project requirements."
        ),
        L(
          "Menjaga komunikasi antaranggota tim dan membantu menyelesaikan kendala selama pengerjaan proyek.",
          "Maintained team communication and helped address issues during project development."
        )
      ],

      skills: [
        "Project Management",
        "Team Coordination",
        "Project Planning",
        "Communication",
        "Problem Solving"
      ]
    }
  ],



  
  // ====================================================
  // I. PROYEK (PROJECTS)
  // ====================================================

  // Keterangan:
  // slug       = Identitas unik proyek
  // name       = Nama proyek
  // categories = Kategori untuk filter proyek
  // label      = Label singkat proyek
  // desc       = Deskripsi singkat dalam dua bahasa
  // stack      = Teknologi yang digunakan dalam proyek
  // image      = Gambar utama / thumbnail proyek
  // gallery    = Kumpulan gambar tambahan proyek
  // demo       = Link website atau demo proyek
  // repo       = Link repository GitHub
  // detail     = Informasi lengkap mengenai proyek, meliputi:
  //              - overview   : Gambaran umum proyek
  //              - features   : Fitur-fitur proyek
  //              - role       : Peran dan kontribusi dalam proyek
  //              - challenges : Tantangan selama pengerjaan
  //              - outcome    : Hasil akhir proyek

  // Catatan gambar:
  // Simpan gambar proyek di dalam folder assets.
  // Setiap proyek memiliki folder tersendiri.
  // Contoh:
  // assets/edvora/edvora1.jpg
  // assets/edvora/edvora2.jpg
  // assets/edvora/edvora3.jpg

  projects: [

    // --------------------------------------------------
    // 1. EDVORA.FUN
    // --------------------------------------------------

    
    {
    slug: "edvora",
    name: "Edvora.fun",

    categories: [
        "Web Development",
        "Education Technology",
        "Artificial Intelligence"
    ],

    label: "Web Application / Education Technology",

    desc: L(
        "Platform pembelajaran dan latihan UTBK berbasis web yang dikembangkan sebagai proyek mata kuliah Big Data. Edvora menyediakan latihan soal, simulasi, try out, serta evaluasi perkembangan belajar untuk membantu siswa kelas 12 SMA mempersiapkan UTBK.",
        "A web-based UTBK learning and practice platform developed as part of a Big Data course project. Edvora provides practice questions, simulations, tryouts, and learning progress evaluations to help 12th-grade students prepare for the UTBK."
    ),

    stack: [
        "Laravel",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL",
        "Supabase"
    ],

    image: "assets/edvora/edvora1.jpg",

    gallery: [
        "assets/edvora/edvora1.jpg",
        "assets/edvora/edvora2.jpg",
        "assets/edvora/edvora3.jpg",
        "assets/edvora/edvora4.jpg",
        "assets/edvora/edvora5.jpg",
        "assets/edvora/edvora6.jpg",
        "assets/edvora/edvora7.jpg",
        "assets/edvora/edvora8.jpg",
        "assets/edvora/edvora9.jpg",
        "assets/edvora/edvora10.jpg",
        "assets/edvora/edvora11.jpg",
        "assets/edvora/edvora12.jpg",
        "assets/edvora/edvora13.jpg",
        "assets/edvora/edvora14.jpg",
        "assets/edvora/edvora15.jpg",
        "assets/edvora/edvora16.jpg",
        "assets/edvora/edvora17.jpg"
    ],

    demo: "",

    repo: "https://github.com/sakhiasyam18/edvora-app",

    detail: {
        overview: L(
        "Edvora.fun merupakan platform pembelajaran dan latihan UTBK berbasis web yang dikembangkan sebagai proyek mata kuliah Big Data. Platform ini dirancang untuk membantu siswa kelas 12 SMA dalam mempersiapkan UTBK melalui latihan soal, simulasi, try out, dan pemantauan perkembangan belajar.",
        "Edvora.fun is a web-based UTBK learning and practice platform developed as part of a Big Data course project. It is designed to help 12th-grade students prepare for the UTBK through practice questions, simulations, tryouts, and learning progress tracking."
        ),

        background: L(
        "Pengembangan Edvora dilatarbelakangi oleh kebutuhan siswa dalam mempersiapkan UTBK. Persiapan tersebut membutuhkan latihan soal yang terarah dan konsisten, media latihan yang fleksibel serta mudah diakses, dan evaluasi hasil latihan untuk mengetahui kemampuan serta perkembangan belajar.",
        "Edvora was developed in response to students' needs when preparing for the UTBK. Preparation requires structured and consistent practice, flexible and accessible learning media, and practice evaluations to understand students' abilities and learning progress."
        ),

        problem: L(
        "Siswa membutuhkan sarana latihan UTBK yang dapat digunakan secara fleksibel dan menyediakan latihan dari berbagai subtes. Selain itu, siswa memerlukan evaluasi untuk mengetahui hasil pengerjaan, memahami kemampuan pada setiap subtes, dan mengidentifikasi materi yang masih perlu dipelajari kembali.",
        "Students need a flexible platform for UTBK practice that provides questions across different subtests. They also need evaluations to review their results, understand their performance in each subtest, and identify topics that require further study."
        ),

        solution: L(
        "Edvora dikembangkan sebagai platform latihan UTBK yang mengintegrasikan berbagai mode pengerjaan soal, try out, pembahasan, dan pemantauan perkembangan belajar. Platform ini juga dilengkapi gamifikasi untuk memberikan pengalaman belajar yang lebih interaktif serta fitur generator soal berbantuan Large Language Model untuk membantu editor menambahkan soal.",
        "Edvora was developed as a UTBK practice platform integrating multiple question-solving modes, tryouts, explanations, and learning progress tracking. It also includes gamification to provide a more interactive learning experience and a Large Language Model-assisted question generator to help editors add questions."
        ),

        features: L(
        "• Latihan soal: menyediakan mode fleksibel, simulasi, dan remedial untuk menyesuaikan kebutuhan latihan siswa.\n• Try Out: menyediakan latihan dalam format ujian untuk menguji pemahaman dan kemampuan siswa.\n• Bank soal: mengelola soal berdasarkan tujuh subtes dan berbagai topik serta tingkat kesulitan.\n• Evaluasi dan riwayat latihan: membantu siswa melihat hasil pengerjaan dan perkembangan belajar.\n• Gamifikasi: menyediakan XP, poin, dan level untuk mendukung pengalaman belajar yang lebih interaktif.\n• Generator soal AI: membantu editor menghasilkan soal secara otomatis dengan bantuan Large Language Model.",
        "• Practice questions: provides flexible, simulation, and remedial modes to accommodate students' practice needs.\n• Tryouts: provides exam-style practice to assess students' understanding and abilities.\n• Question bank: manages questions across seven subtests, various topics, and difficulty levels.\n• Evaluation and practice history: helps students review their results and learning progress.\n• Gamification: provides XP, points, and levels to support a more interactive learning experience.\n• AI question generator: helps editors generate questions automatically with the assistance of a Large Language Model."
        ),

        stack: L(
        "Platform dikembangkan menggunakan Laravel sebagai framework backend, React.js dan TypeScript untuk pengembangan antarmuka, Tailwind CSS untuk styling, serta PostgreSQL dan Supabase untuk pengelolaan database.",
        "The platform was developed using Laravel as the backend framework, React.js and TypeScript for frontend development, Tailwind CSS for styling, and PostgreSQL and Supabase for database management."
        ),

        role: L(
        "Berperan sebagai Project Manager yang mengoordinasikan tim selama proses pengembangan Edvora.fun. Bertanggung jawab dalam mengatur pembagian tugas, memantau progres pekerjaan, menjaga komunikasi antaranggota, serta terlibat dalam penentuan kebutuhan fitur, pengujian, dan evaluasi platform.",
        "Served as the Project Manager, coordinating the team throughout the development of Edvora.fun. Responsibilities included assigning tasks, monitoring progress, maintaining team communication, and contributing to feature planning, platform testing, and evaluation."
        ),

        process: L(
        "Pengembangan dimulai dengan mengidentifikasi kebutuhan dan kendala siswa dalam persiapan UTBK. Tim kemudian merancang konsep serta fitur platform, dilanjutkan dengan pengembangan website dan integrasi fitur. Setelah platform dapat digunakan, dilakukan pengujian dan evaluasi berdasarkan penggunaan serta masukan pengguna. Hasil evaluasi digunakan sebagai dasar untuk melakukan perbaikan UI/UX, optimasi server dan database, penambahan bank soal, serta pengembangan fitur generator soal berbantuan LLM.",
        "Development began by identifying students' needs and challenges in preparing for the UTBK. The team then designed the platform concept and features, followed by website development and feature integration. Once the platform was usable, testing and evaluation were conducted based on usage and user feedback. The evaluation results guided improvements to the UI/UX, server and database optimization, question bank expansion, and development of an LLM-assisted question generator."
        ),

        challenges: L(
        "Selama pengembangan, tim menghadapi beberapa kendala, antara lain performa aplikasi yang kurang optimal akibat kapasitas RAM VPS yang terbatas dan latensi database Supabase yang sebelumnya berlokasi di Mumbai. Selain itu, terdapat beberapa aspek UI/UX yang perlu diperbaiki serta kendala pada proses upload gambar soal. Tim melakukan upgrade spesifikasi VPS, memindahkan lokasi database ke Singapura, memperbaiki tampilan antarmuka, dan menyempurnakan proses upload soal.",
        "During development, the team encountered several challenges, including suboptimal application performance due to limited VPS RAM capacity and database latency when Supabase was hosted in Mumbai. Other issues involved UI/UX improvements and difficulties uploading question images. The team addressed these challenges by upgrading the VPS specifications, moving the database location to Singapore, improving the interface, and refining the question upload process."
        )
    }
    },





    // --------------------------------------------------
    // 2. SKINCHECK
    // --------------------------------------------------

    {
      slug: "skincheck",

      name: "SkinCheck",

      categories: [
        "Mobile Development",
        "Artificial Intelligence"
      ],

      label: "Mobile / Computer Vision",

      desc: L(
        "Aplikasi mobile berbasis computer vision untuk membantu mendeteksi dan mengklasifikasikan kondisi kulit dari gambar.",
        "A mobile application using computer vision to help detect and classify skin conditions from images."
      ),

      stack: [],

      image: "",
      gallery: [],

      demo: "",
      repo: "",

      detail: {}
    },


    // --------------------------------------------------
    // 3. ARUNGMASA
    // --------------------------------------------------

    {
      slug: "arungmasa",

      name: "ArungMasa",

      categories: [],

      label: "[Kategori proyek]",

      desc: TBA,

      stack: [],

      image: "",
      gallery: [],

      demo: "",
      repo: "",

      detail: {}
    },


    // --------------------------------------------------
    // 4. WEBSITE SDN 2 KREBET
    // --------------------------------------------------

    
    {
    slug: "sdn2krebet",

    name: "Website SDN 2 Krebet",

    categories: [
        "Web Development",
        "Education Technology"
    ],

    label: "Web Application / School Profile",

    desc: L(
        "Website profil sekolah yang dikembangkan untuk mempermudah masyarakat memperoleh informasi mengenai SDN 2 Krebet melalui media digital.",
        "A school profile website developed to make information about SDN 2 Krebet more accessible to the public through digital media."
    ),

    stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "PHP",
        "Laravel"
    ],

    image: "assets/sdn2krebet/sdn2krebet1.jpg",

    gallery: [
    "assets/sdn2krebet/sdn2krebet1.jpg",
    "assets/sdn2krebet/sdn2krebet2.jpg",
    "assets/sdn2krebet/sdn2krebet3.jpg",
    "assets/sdn2krebet/sdn2krebet4.jpg",
    "assets/sdn2krebet/sdn2krebet5.jpg",
    "assets/sdn2krebet/sdn2krebet6.jpg",
    "assets/sdn2krebet/sdn2krebet7.jpg"
    ],

    demo: "",

    repo: "https://github.com/arrayyandaffa/projecakhirpemweb",

    detail: {
        overview: L(
        "Website SDN 2 Krebet merupakan website profil sekolah yang dikembangkan sebagai bagian dari tugas perkuliahan semester pertama sekaligus memenuhi kebutuhan mitra. Website ini menyediakan berbagai informasi mengenai identitas, lingkungan, tenaga pendidik, peserta didik, serta kegiatan sekolah agar lebih mudah diakses oleh masyarakat.",
        "The SDN 2 Krebet website is a school profile website developed as part of a first-semester university project and to address a partner school's needs. It provides information about the school's identity, environment, teaching staff, students, and activities, making it more accessible to the public."
        ),

        background: L(
        "Informasi mengenai sekolah terkadang sulit ditemukan oleh masyarakat melalui internet. Calon orang tua siswa maupun masyarakat umum mungkin membutuhkan informasi tertentu, seperti profil sekolah, visi dan misi, tenaga pendidik, hingga kegiatan sekolah. Oleh karena itu, dibutuhkan media digital yang dapat menyajikan informasi sekolah secara lebih terpusat dan mudah diakses.",
        "School information can sometimes be difficult for the public to find online. Prospective parents and the wider community may need details such as the school's profile, vision and mission, teaching staff, and activities. Therefore, a digital platform was needed to present school information in a centralized and accessible way."
        ),

        problem: L(
        "Belum tersedianya media informasi digital yang menyajikan berbagai informasi SDN 2 Krebet secara terpusat membuat masyarakat kesulitan memperoleh gambaran lengkap mengenai sekolah. Informasi dasar seperti profil, struktur organisasi, data guru, dan kegiatan sekolah perlu disediakan agar dapat diakses tanpa harus mencari informasi secara terpisah.",
        "The lack of a centralized digital information platform made it difficult for the public to obtain a complete overview of SDN 2 Krebet. Basic information such as the school profile, organizational structure, teacher data, and school activities needed to be made available without requiring users to search across separate sources."
        ),

        solution: L(
        "Mengembangkan website profil sekolah yang menyatukan berbagai informasi SDN 2 Krebet dalam satu platform. Website dirancang dari awal dengan tampilan modern yang menyesuaikan identitas visual dan logo sekolah, serta menyediakan halaman informasi yang dapat diakses oleh calon orang tua siswa dan masyarakat umum.",
        "Developed a school profile website that brings various types of information about SDN 2 Krebet together on one platform. The website was designed from scratch with a modern appearance that follows the school's visual identity and logo, providing accessible information for prospective parents and the wider community."
        ),

        features: L(
        "• Beranda: menampilkan halaman utama dan informasi pengantar sekolah.\n• Profil sekolah: menyajikan informasi umum mengenai SDN 2 Krebet.\n• Tentang sekolah: menyediakan informasi lebih lanjut mengenai sekolah.\n• Visi dan misi: menampilkan arah dan tujuan penyelenggaraan pendidikan sekolah.\n• Struktur organisasi: menyajikan susunan organisasi sekolah.\n• Akreditasi: menampilkan informasi akreditasi sekolah.\n• Data guru dan tenaga kependidikan: menyajikan informasi tenaga pendidik dan kependidikan.\n• Data siswa: menampilkan informasi peserta didik kelas 1 hingga kelas 6.\n• Galeri kegiatan: mendokumentasikan berbagai kegiatan sekolah melalui foto.\n• Kontak dan lokasi: menyediakan informasi kontak serta lokasi sekolah melalui Google Maps.",
        "• Home: presents the main page and introductory school information.\n• School profile: provides general information about SDN 2 Krebet.\n• About the school: presents additional information about the school.\n• Vision and mission: outlines the school's educational direction and objectives.\n• Organizational structure: displays the school's organizational structure.\n• Accreditation: presents the school's accreditation information.\n• Teacher and educational staff data: provides information about teaching and educational personnel.\n• Student data: displays student information from grades 1 through 6.\n• Activity gallery: documents various school activities through photographs.\n• Contact and location: provides contact information and the school's location through Google Maps."
        ),

        stack: L(
        "Website dikembangkan menggunakan HTML, CSS, dan JavaScript untuk membangun antarmuka, serta PHP dengan framework Laravel untuk mendukung pengembangan aplikasi web. Tools yang digunakan selama pengerjaan meliputi Visual Studio Code, GitHub, dan XAMPP.",
        "The website was developed using HTML, CSS, and JavaScript for the interface, along with PHP and the Laravel framework for web application development. Tools used during development included Visual Studio Code, GitHub, and XAMPP."
        ),

        role: L(
        "Berperan sebagai anggota tim pengembang yang terdiri dari tiga orang dengan pembagian tanggung jawab pada bagian frontend, backend, dan database. Berkontribusi dalam pengembangan awal website, penyelarasan tampilan dengan identitas visual sekolah, serta membantu memastikan hasil pengembangan dapat digunakan sesuai kebutuhan mitra. Setiap anggota juga saling membantu ketika menghadapi kendala selama pengerjaan.",
        "Worked as a member of a three-person development team, with responsibilities divided across frontend, backend, and database development. Contributed to the initial website development, aligned the interface with the school's visual identity, and helped ensure the website met the partner's needs. Team members also supported one another in addressing development challenges."
        ),

        process: L(
        "Proyek dimulai dengan mengidentifikasi kebutuhan informasi sekolah dan melakukan wawancara bersama pihak mitra melalui Google Meet. Berdasarkan kebutuhan tersebut, tim menyusun rancangan website dan mulai mengembangkan antarmuka, backend, serta pengelolaan data. Selama proses pengerjaan, terdapat penambahan kebutuhan dari pihak sekolah, seperti informasi guru, tenaga kependidikan, siswa, akreditasi, dan integrasi lokasi melalui Google Maps. Pengembangan dilakukan secara kolaboratif hingga website selesai dan dapat digunakan.",
        "The project began by identifying the school's information needs and conducting an interview with the partner through Google Meet. Based on these requirements, the team planned the website and began developing the interface, backend, and data management. During development, the school requested additional information, including teacher, educational staff, student, and accreditation data, as well as Google Maps location integration. The team worked collaboratively until the website was completed and ready for use."
        ),

        challenges: L(
        "Sebagai proyek pengembangan website pada semester pertama, tantangan utama adalah masih terbatasnya pengalaman dalam pemrograman web, penggunaan Laravel, serta pengelolaan kode melalui GitHub. Proses pengerjaan juga membutuhkan penyesuaian terhadap kebutuhan tambahan dari pihak sekolah. Kendala tersebut diatasi melalui diskusi bersama anggota tim, konsultasi dengan dosen, serta memanfaatkan AI sebagai sarana belajar dan membantu memahami permasalahan teknis.",
        "As an early university web development project, the main challenges involved limited experience in web programming, Laravel, and code management using GitHub. The development process also required adjustments to additional requirements from the school. These challenges were addressed through discussions with team members, consultations with the lecturer, and the use of AI as a learning resource to better understand technical issues."
        )
    }
    },


  ],


  // ====================================================
  // J. PENELITIAN (RESEARCH)
  // ====================================================

  // Format:
  // {
  //   title: "Judul penelitian",
  //   field: "Bidang penelitian",
  //   status: "Ongoing / Completed / Published",
  //   background: "Latar belakang",
  //   objectives: "Tujuan penelitian",
  //   problem: "Permasalahan",
  //   method: "Metode",
  //   dataset: "Dataset",
  //   tools: ["Tools yang digunakan"],
  //   findings: "Hasil penelitian",
  //   link: "Link publikasi"
  // }

  research: [],


  // ====================================================
  // K. SERTIFIKASI (CERTIFICATIONS)
  // ====================================================

  // Format:
  // {
  //   name: "Nama sertifikat",
  //   issuer: "Penerbit",
  //   date: "Tanggal diperoleh",
  //   credential: "ID kredensial",
  //   image: "Gambar sertifikat",
  //   verify: "Link verifikasi",
  //   pdf: "File sertifikat"
  // }

  certifications: [
    {
      name: L(
        "Fundamental Course: Intro to Software Engineering",
        "Fundamental Course: Intro to Software Engineering"
      ),
      issuer: "RevoU",
      date: L("Mei 2024", "May 2024"),
      description: L(
        "Menyelesaikan kursus dasar Software Engineering dengan proyek akhir berupa website profil/galeri responsif menggunakan HTML, CSS (SCSS & Bootstrap), dan JavaScript.",
        "Completed a foundational Software Engineering course with a final project building a responsive profile/gallery website using HTML, CSS (SCSS & Bootstrap), and JavaScript."
      ),
      credential: "",
      image: "",
      verify: "",
      pdf: ""
    }
  ]


};


// ======================================================
// AKHIR DATA PORTFOLIO
// ======================================================
