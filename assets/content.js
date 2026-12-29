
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
        "Platform pembelajaran dan latihan UTBK berbasis web untuk siswa kelas 12 SMA. Edvora menyediakan latihan soal berdasarkan tujuh subtes UTBK, beberapa mode pengerjaan, pembahasan, serta fitur pemantauan perkembangan belajar. Platform ini juga dilengkapi halaman pengelolaan bank soal dan generator soal berbantuan AI untuk admin.",
        "A web-based UTBK learning and practice platform for 12th-grade high school students. Edvora provides practice questions across seven UTBK subtests, multiple practice modes, answer explanations, and learning progress tracking. It also includes question bank management and an AI-assisted question generator for administrators."
    ),

    stack: [
        "Laravel",
        "React.js",
        "Inertia.js",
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
        "Edvora.fun merupakan proyek pengembangan platform pembelajaran UTBK berbasis web yang dikerjakan sebagai bagian dari mata kuliah Big Data. Platform ini dirancang untuk membantu siswa kelas 12 SMA mempersiapkan UTBK melalui latihan soal, simulasi, dan evaluasi hasil belajar.",
        "Edvora.fun is a web-based UTBK learning platform developed as part of a Big Data course project. It was designed to help 12th-grade high school students prepare for the UTBK through practice questions, simulations, and learning progress evaluation."
        ),

        features: [
        L(
            "Beranda dan Dashboard Siswa: Menampilkan ringkasan aktivitas belajar, akses ke fitur latihan, tryout, dan rekomendasi latihan berdasarkan subtes.",
            "Student Dashboard: Displays learning activity summaries, access to practice and tryout features, and practice recommendations by subtest."
        ),
        L(
            "Tujuh Subtes UTBK: Mencakup Penalaran Umum, Pengetahuan dan Pemahaman Umum, Pemahaman Bacaan dan Menulis, Pengetahuan Kuantitatif, Literasi Bahasa Indonesia, Literasi Bahasa Inggris, dan Penalaran Matematika.",
            "Seven UTBK Subtests: Covers General Reasoning, General Knowledge and Understanding, Reading and Writing Comprehension, Quantitative Knowledge, Indonesian Literacy, English Literacy, and Mathematical Reasoning."
        ),
        L(
            "Beragam Mode Latihan: Menyediakan latihan fleksibel, remedial, simulasi, dan tryout untuk mendukung kebutuhan belajar siswa.",
            "Multiple Practice Modes: Provides flexible practice, remedial practice, simulation, and tryout modes to support different learning needs."
        ),
        L(
            "Pembahasan dan Evaluasi: Menyediakan pembahasan soal serta informasi hasil pengerjaan untuk membantu siswa mengevaluasi pemahaman.",
            "Explanations and Evaluation: Provides question explanations and practice results to help students evaluate their understanding."
        ),
        L(
            "Riwayat Pengerjaan: Menampilkan daftar aktivitas latihan dan status pengerjaan siswa.",
            "Practice History: Displays students' practice activities and completion status."
        ),
        L(
            "Perkembangan Belajar: Menampilkan ringkasan perkembangan pengerjaan, hasil tryout, dan penguasaan materi berdasarkan subtes.",
            "Learning Progress: Displays practice progress, tryout results, and performance summaries across subtests."
        ),
        L(
            "Profil Pengguna: Menyediakan halaman informasi akun dan profil siswa.",
            "User Profile: Provides a page for student account and profile information."
        ),
        L(
            "Dashboard Admin: Menyediakan tampilan ringkasan data dan akses ke pengelolaan soal.",
            "Admin Dashboard: Provides data summaries and access to question management."
        ),
        L(
            "Bank Soal: Memungkinkan pengelolaan daftar soal berdasarkan subtes dan informasi soal.",
            "Question Bank: Supports question management based on subtests and question information."
        ),
        L(
            "Generator Soal AI: Menyediakan fitur untuk membantu proses pembuatan soal melalui antarmuka generator soal.",
            "AI Question Generator: Provides a feature to assist the question creation process through a question generator interface."
        )
        ],

        role: L(
        "Berperan sebagai Project Manager dengan mengoordinasikan anggota tim, menyusun pembagian tugas, memantau progres pengembangan, dan membantu memastikan fitur dikembangkan sesuai kebutuhan proyek.",
        "Served as Project Manager, coordinating team members, assigning tasks, monitoring development progress, and helping ensure features were developed according to project requirements."
        ),

        challenges: L(
        "Mengoordinasikan pengerjaan proyek dengan beberapa kebutuhan fitur yang saling berkaitan, membagi pekerjaan antaranggota, serta memastikan proses pengembangan berjalan sesuai rencana.",
        "Coordinating a project with multiple interconnected features, distributing tasks among team members, and keeping development on track."
        ),

        outcome: L(
        "Menghasilkan platform latihan UTBK berbasis web dengan fitur untuk siswa dan pengelolaan soal bagi admin.",
        "Developed a web-based UTBK practice platform with student-facing features and question management tools for administrators."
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
        "Web Development"
      ],

      label: "Web / Education",

      desc: L(
        "Website profil sekolah untuk menyajikan informasi dan layanan digital sekolah.",
        "A school profile website presenting school information and digital services."
      ),

      stack: [],

      image: "",
      gallery: [],

      demo: "",
      repo: "",

      detail: {}
    }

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

  certifications: []


};


// ======================================================
// AKHIR DATA PORTFOLIO
// ======================================================
