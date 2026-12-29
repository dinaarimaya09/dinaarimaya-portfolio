// SEMUA DATA DI SINI. Teks dua bahasa: L("Indonesia","English"). Kosong ("" / []) = disembunyikan / placeholder.
const L=(id,en)=>({id,en}), TBA=L("[Lengkapi data ini]","[Add this information]");
const DATA={
profile:{name:"[NAMA LENGKAP]",initials:"NL",title:"Full-Stack Web Developer",
 intro:L("Saya membangun aplikasi web modern, memastikan kualitas perangkat lunak melalui pengujian, serta mengembangkan solusi berbasis kecerdasan buatan untuk menyelesaikan permasalahan nyata.","I build modern web applications, ensure software quality through testing, and develop AI-powered solutions to solve real-world problems."),
 photo:"", cv:{id:"assets/cv-id.pdf",en:"assets/cv-en.pdf"}, available:true,
 stats:{gpa:"",projects:"",years:"",tech:""}},
social:{GitHub:"",LinkedIn:"",Email:"",Instagram:""}, // Email: "mailto:nama@contoh.com"
formEndpoint:"", // contoh: https://formspree.io/f/xxxxxxx
about:{text:L("Saya mahasiswa S1 Teknik Informatika di [Universitas], [Fakultas], yang berfokus pada pengembangan web full-stack, rekayasa perangkat lunak, dan kecerdasan buatan. Saya terbiasa memecah masalah menjadi bagian kecil dan mempelajari teknologi baru sesuai kebutuhan.","I am an Informatics Engineering undergraduate at [University], [Faculty], focusing on full-stack web development, software engineering, and AI. I break problems into small parts and learn new technology as the work requires."),
 highlights:[[L("Pendidikan","Education"),L("S1 Teknik Informatika","BSc Informatics Engineering")],[L("Minat utama","Main interest"),L("Full-Stack Web","Full-stack web")],[L("Fokus saat ini","Current focus"),TBA],[L("Tujuan karier","Career goal"),TBA]],
 quote:L("Teknologi yang baik dimulai dari masalah yang benar-benar dipahami.","Good technology starts with a problem that is truly understood.")},
// CONTOH: hapus yang belum pernah Anda gunakan
skills:{"Programming":["JavaScript","TypeScript","Python","PHP","Java","SQL"],"Frontend":["HTML5","CSS3","React.js","Tailwind CSS"],"Backend":["Laravel","Node.js","Express.js","REST API"],"Database":["MySQL","PostgreSQL","Supabase"],"AI & ML":["Machine Learning","NLP","Computer Vision","LLM","RAG"],"Tools":["Git","GitHub","VS Code","Figma","Postman"]},
learning:[], // contoh: ["TypeScript"]
// Timeline: {title, role, period, desc, points:[L(..)], skills:[]}
experience:[], education:[{title:"[Universitas]",role:L("S1 Teknik Informatika, [Fakultas]","BSc Informatics Engineering, [Faculty]"),period:"[Tahun masuk] – [Estimasi lulus]",desc:L("IPK, mata kuliah relevan, dan prestasi: [lengkapi]","GPA, relevant coursework, and achievements: [to be added]")}],
organization:[], leadership:[],
// Proyek: categories dipakai filter. detail diisi berurutan sesuai DETAIL di app.js.
projects:[
 {slug:"edvora",name:"Edvora.fun",categories:["Web Development"],label:"Web / Education Technology",desc:L("Platform latihan dan simulasi UTBK berbasis web untuk membantu siswa kelas 12 bersiap lewat berbagai mode latihan dan evaluasi.","A web-based UTBK practice and simulation platform helping grade 12 students prepare through several practice and evaluation modes."),stack:[],image:"",gallery:[],demo:"",repo:"",detail:{}},
 {slug:"skincheck",name:"SkinCheck",categories:["Mobile Development","Artificial Intelligence"],label:"Mobile / Computer Vision",desc:L("Aplikasi mobile berbasis computer vision untuk membantu mendeteksi dan mengklasifikasikan kondisi kulit dari gambar.","A mobile app using computer vision to help detect and classify skin conditions from images."),stack:[],image:"",gallery:[],demo:"",repo:"",detail:{}},
 {slug:"arungmasa",name:"ArungMasa",categories:[],label:"[Kategori]",desc:TBA,stack:[],image:"",gallery:[],demo:"",repo:"",detail:{}},
 {slug:"sdn2krebet",name:"Website SDN 2 Krebet",categories:["Web Development"],label:"Web / Education",desc:L("Website profil sekolah untuk menyajikan informasi dan layanan digital sekolah.","A school profile website presenting school information and digital services."),stack:[],image:"",gallery:[],demo:"",repo:"",detail:{}}],
// Penelitian: {title, field, status:"Ongoing|Completed|Published", background, objectives, problem, method, dataset, tools, findings, link}
research:[],
// Sertifikat: {name, issuer, date, credential, image, verify, pdf}
certifications:[]};
