
/* =========================================================
   1. KONFIGURASI AWAL & GLOBAL VARIABLES
========================================================= */

// Helper untuk memilih elemen HTML
const $ = (selector) => document.querySelector(selector);

// Bahasa dan filter proyek
let lang = "en";
let filter = "All";

// Mengambil preferensi bahasa dari localStorage
try {
  lang = localStorage.lang || "en";
} catch (e) {}

// Helper untuk menampilkan teks sesuai bahasa
const t = (value) =>
  value && value.id !== undefined
    ? value[lang]
    : value ?? "";

// Helper untuk menentukan bahasa Indonesia atau Inggris
const T = (indonesian, english) =>
  lang === "id" ? indonesian : english;


/* =========================================================
   2. NAVIGATION & PROJECT DETAIL CONFIGURATION
========================================================= */

// Daftar menu navigasi
const NAV = [
  ["top", "Beranda", "Home"],
  ["about", "Tentang", "About"],
  ["skills", "Keahlian", "Skills"],
  ["experience", "Pengalaman", "Experience"],
  ["projects", "Proyek", "Projects"],
  ["education", "Pendidikan", "Education"],
  ["organization", "Organisasi", "Organization"],
  ["leadership", "Kepemimpinan", "Leadership"],
  ["research", "Penelitian", "Research"],
  ["certifications", "Sertifikasi", "Certifications"],
  ["contact", "Kontak", "Contact"]
];

// Daftar bagian detail studi kasus proyek
const DETAIL = [
  ["overview", "Gambaran proyek", "Project overview"],
  ["background", "Latar belakang", "Background"],
  ["problem", "Permasalahan", "Problem statement"],
  ["solution", "Solusi", "Proposed solution"],
  ["features", "Fitur utama", "Key features"],
  ["stack", "Teknologi", "Technology stack"],
  ["role", "Peran dan kontribusi", "My role and contributions"],
  ["process", "Proses pengembangan", "Development process"],
  ["challenges", "Tantangan dan solusi", "Challenges and solutions"]
];


/* =========================================================
   3. REUSABLE HELPER FUNCTIONS
========================================================= */

// Mengubah daftar teknologi atau skill menjadi tag HTML
const tags = (items) =>
  (items || [])
    .map((item) => `<span class="tag">${item}</span>`)
    .join("");

// Menampilkan tautan media sosial
const social = () =>
  Object.entries(DATA.social)
    .map(([name, url]) =>
      url
        ? `<a href="${name === "Email" && !url.startsWith("mailto:") ? "mailto:" + url : url}" target="_blank" rel="noopener">${name}</a>`
        : `<span class="tag">${name}: ${T("belum diisi", "not set")}</span>`
    )
    .join(" ");

// Membuat struktur section
const sec = (id, title, subtitle, body) =>
  !body.trim() ? "" : `
    <section id="${id}">
      <h2>${title}</h2>
      <p class="sub">${subtitle}</p>
      ${body}
    </section>
  `;

// Tampilan ketika belum ada data
const empty = () => "";

// Menampilkan gambar proyek atau placeholder
const shot = (src, alt) =>
  src
    ? `<img class="shot" src="${src}" alt="${alt}" loading="lazy">`
    : `<div class="shot">${T(
        "Screenshot belum tersedia",
        "Screenshot not yet available"
      )}</div>`;


/* =========================================================
   4. TIMELINE COMPONENT
========================================================= */

// Menampilkan pengalaman, pendidikan, organisasi, dan kepemimpinan
const timeline = (items) =>
  items.length
    ? items
        .map(
          (item) => `
            <div class="time">
              <h3>${t(item.title)}</h3>

              <b>${t(item.role)}</b>

              <div class="sub" style="margin:0">
                ${t(item.period)}
              </div>

              <p>${t(item.desc)}</p>

              <ul>
                ${(item.points || [])
                  .map((point) => `<li>${t(point)}</li>`)
                  .join("")}
              </ul>

              <div class="row">
                ${tags(item.skills)}
              </div>
            </div>
          `
        )
        .join("")
    : empty();


/* =========================================================
   5. HOME PAGE
========================================================= */

function home() {
  const profile = DATA.profile;
  const about = DATA.about;
  const stats = profile.stats;

  // Kategori filter proyek
  const categories = [
    "All",
    "Web Development",
    "Mobile Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Research & Innovation"
  ].filter((c) => c === "All" || DATA.projects.some((p) => p.categories.includes(c)));

  // Filter proyek berdasarkan kategori yang dipilih
  const projects = DATA.projects.filter(
    (project) =>
      filter === "All" || project.categories.includes(filter)
  );

  return (

    /* -----------------------------------------------------
       A. HERO SECTION
    ----------------------------------------------------- */

    `
      <section class="hero" id="top">

        <div>
          ${
            profile.available
              ? `<span class="tag">
                   ● ${T(
                     "Terbuka untuk Kesempatan Magang",
                     "Open to Internship Opportunities"
                   )}
                 </span>`
              : ""
          }

          <p>${T("Halo, saya", "Hello, I’m")}</p>

          <h1>${profile.name}</h1>

          <h3>${profile.title}</h3>

          <p>${t(profile.intro)}</p>

          <div class="row">
            <a class="btn" href="${t(profile.cv)}" download>
              ${T("Unduh CV", "Download CV")}
            </a>

            <a class="btn alt" href="#contact">
              ${T("Mari Berdiskusi", "Let’s Talk")}
            </a>
          </div>

          <div class="row">
            ${social()}
          </div>

          <div class="row">
            ${
              [
                ["IPK", "GPA", stats.gpa],
                ["Proyek", "Projects", stats.projects],
                ["Tahun pengalaman", "Years of experience", stats.years],
                ["Teknologi", "Technologies", stats.tech]
              ]
                .filter((item) => item[2])
                .map(
                  (item) => `
                    <div>
                      <h3>${item[2] || "—"}</h3>
                      <small>${T(item[0], item[1])}</small>
                    </div>
                  `
                )
                .join("&emsp;")
            }
          </div>
        </div>

        ${
          profile.photo
            ? `<div class="photo-frame"><div><img src="${profile.photo}" alt="${profile.name}"></div></div>`
            : `<div class="photo">${T(
                "Foto profil Anda",
                "Your profile photo"
              )}</div>`
        }

      </section>
    `

    /* -----------------------------------------------------
       B. ABOUT SECTION
    ----------------------------------------------------- */

    + sec(
      "about",
      T("Tentang Saya", "About Me"),
      T("Kenali saya lebih dekat.", "Get to know me."),
      `
        <p style="max-width:70ch">
          ${t(about.text)}
        </p>

        <div class="grid">
          ${about.highlights
            .map(
              (highlight) => `
                <div class="card">
                  <small>${t(highlight[0])}</small>
                  <h3>${t(highlight[1])}</h3>
                </div>
              `
            )
            .join("")}
        </div>

        <blockquote>
          <h3>“${t(about.quote)}”</h3>
        </blockquote>
      `
    )

    /* -----------------------------------------------------
       C. SKILLS SECTION
    ----------------------------------------------------- */

    + sec(
      "skills",
      T("Keahlian & Teknologi", "Skills & Technologies"),
      T(
        "Teknologi dan tools yang saya gunakan untuk membangun solusi digital.",
        "The technologies and tools I use to build digital solutions."
      ),
      `
        <div class="grid">
          ${Object.entries(DATA.skills)
            .map(
              ([category, items]) => `
                <div class="card">
                  <h3>${category}</h3>

                  <div class="row">
                    ${tags(items)}
                  </div>
                </div>
              `
            )
            .join("")}
        </div>

        ${DATA.learning.length ? `<h3 style="margin-top:28px">${T("Sedang dipelajari", "Currently learning")}</h3><div class="row">${tags(DATA.learning)}</div>` : ""}
      `
    )

    /* -----------------------------------------------------
       D. EXPERIENCE SECTION
    ----------------------------------------------------- */

    + sec(
      "experience",
      T("Pengalaman", "Experience"),
      T(
        "Kerja, magang, dan freelance.",
        "Work, internships, and freelance."
      ),
      timeline(DATA.experience)
    )

    /* -----------------------------------------------------
       E. PROJECTS SECTION
    ----------------------------------------------------- */

    + sec(
      "projects",
      T("Proyek Unggulan", "Featured Projects"),
      T(
        "Beberapa karya dan solusi digital yang pernah saya kembangkan.",
        "Selected work and digital solutions I have built."
      ),
      `
        <div class="row">
          ${categories
            .map(
              (category) => `
                <button
                  data-f="${category}"
                  class="${category === filter ? "on" : ""}"
                  aria-pressed="${category === filter}"
                >
                  ${
                    category === "All"
                      ? T("Semua", "All")
                      : category
                  }
                </button>
              `
            )
            .join("")}
        </div>

        <div class="grid projects">
          ${
            projects
              .map(
                (project) => `
                  <article class="card project">

                    ${shot(project.image, project.name)}

                    <small>${project.label}</small>

                    <h3>${project.name}</h3>

                    <p>${t(project.desc)}</p>

                    <div class="row">
                      ${tags(project.stack)}
                    </div>

                    <a class="btn" href="#p-${project.slug}">
                      ${T("Lihat Detail", "View Details")}
                    </a>

                  </article>
                `
              )
              .join("") || empty()
          }
        </div>
      `
    )

    /* -----------------------------------------------------
       F. EDUCATION SECTION
    ----------------------------------------------------- */

    + sec(
      "education",
      T("Pendidikan", "Education"),
      T("Riwayat akademik.", "Academic background."),
      timeline(DATA.education)
    )

    /* -----------------------------------------------------
       G. ORGANIZATION SECTION
    ----------------------------------------------------- */

    + sec(
      "organization",
      T("Organisasi & Kegiatan", "Organization & Activities"),
      T(
        "Komunitas dan kepanitiaan.",
        "Communities and committees."
      ),
      timeline(DATA.organization)
    )

    /* -----------------------------------------------------
       H. LEADERSHIP SECTION
    ----------------------------------------------------- */

    + sec(
      "leadership",
      T("Kepemimpinan & Kontribusi", "Leadership & Contributions"),
      T(
        "Tindakan dan hasil saat memimpin.",
        "Actions and outcomes while leading."
      ),
      timeline(DATA.leadership)
    )

    /* -----------------------------------------------------
       I. RESEARCH SECTION
    ----------------------------------------------------- */

    + sec(
      "research",
      T("Penelitian & Proyek Akademik", "Research & Academic Projects"),
      T(
        "Karya ilmiah dan eksperimen.",
        "Papers and experiments."
      ),
      DATA.research
        .map(
          (research) => `
            <article class="card formal">

              <h3>${t(research.title)}</h3>

              <p>
                ${t(research.field)}
                <span class="tag">${research.status}</span>
              </p>

              ${
                [
                  ["background", "Latar belakang", "Background"],
                  ["objectives", "Tujuan", "Objectives"],
                  ["problem", "Rumusan masalah", "Problem"],
                  ["method", "Metodologi", "Methodology"],
                  ["dataset", "Dataset", "Dataset"],
                  ["tools", "Tools", "Tools"],
                  ["findings", "Temuan", "Findings"]
                ]
                  .filter((field) => research[field[0]])
                  .map(
                    (field) => `
                      <h4>${T(field[1], field[2])}</h4>
                      <p>${t(research[field[0]])}</p>
                    `
                  )
                  .join("")
              }

              ${
                research.link
                  ? `<a href="${research.link}">
                      ${T("Dokumentasi", "Documentation")}
                    </a>`
                  : ""
              }

            </article>
          `
        )
        .join("") || empty()
    )

    /* -----------------------------------------------------
       J. CERTIFICATIONS SECTION
    ----------------------------------------------------- */

    + sec(
      "certifications",
      T("Sertifikasi & Pencapaian", "Certifications & Achievements"),
      T("Klik untuk melihat detail.", "Click to see details."),
      DATA.certifications.length
        ? `
            <div class="grid">
              ${DATA.certifications
                .map(
                  (certification, index) => `
                    <button class="card" data-c="${index}">
                      <b>${t(certification.name)}</b>
                      <br>
                      ${certification.issuer}, ${t(certification.date)}
                      <p>${t(certification.description)}</p>
                    </button>
                  `
                )
                .join("")}
            </div>
          `
        : empty()
    )

    /* -----------------------------------------------------
       K. CONTACT SECTION
    ----------------------------------------------------- */

    + sec(
      "contact",
      T("Mari Terhubung", "Let’s Connect"),
      T(
        "Memiliki peluang kolaborasi, kesempatan magang, atau sekadar ingin berdiskusi mengenai teknologi? Saya akan senang mendengar dari Anda.",
        "Have a collaboration, an internship opportunity, or just want to talk tech? I’d be glad to hear from you."
      ),
      `
        <div class="row">
          ${social()}
        </div>

        <form>
          ${[
            ["name", "Nama", "Name", "text"],
            ["email", "Email", "Email", "email"],
            ["subject", "Subjek", "Subject", "text"]
          ]
            .map(
              (field) => `
                <label>
                  ${T(field[1], field[2])}

                  <input
                    name="${field[0]}"
                    type="${field[3]}"
                    required
                  >
                </label>
              `
            )
            .join("")}

          <label>
            ${T("Pesan", "Message")}

            <textarea
              name="message"
              rows="5"
              required
            ></textarea>
          </label>

          <button class="main">
            ${T("Kirim Pesan", "Send Message")}
          </button>

          <p role="status"></p>
        </form>
      `
    )
  );
}


/* =========================================================
   6. PROJECT DETAIL PAGE
========================================================= */

// Menampilkan halaman detail masing-masing proyek
const body = (text) =>
  text.includes("•")
    ? `<ul class="detail-list">${text.split("•").map((x) => x.trim()).filter(Boolean).map((x) => `<li>${x}</li>`).join("")}</ul>`
    : `<p class="detail-text">${text}</p>`;

function detail(project) {
  return `
    <section>

      <a href="#projects">
        ${T("Kembali ke proyek", "Back to projects")}
      </a>

      <h1>${project.name}</h1>

      <p>${t(project.desc)}</p>

      ${shot(project.image, project.name)}

      
    ${DETAIL
      .filter(([k]) => project.detail[k] || k === "overview" || (k === "stack" && project.stack.length))
      .map(([k, id, en]) => `<h3 class="detail-title">${T(id, en)}</h3>${body(t(project.detail[k] || (k === "overview" ? project.desc : project.stack.join(", "))))}`)
      .join("")}

      <h3>${T("Galeri", "Gallery")}</h3>

      <div class="grid">
        ${
          (project.gallery.length
            ? project.gallery
            : [""]
          )
            .map((image) => image ? `<a href="${image}" target="_blank" rel="noopener">${shot(image, project.name)}</a>` : "")
            .join("")
        }
      </div>

      <div class="row">

        ${
          project.demo
            ? `<a class="btn" href="${project.demo}">Live Demo</a>`
            : ""
        }

        ${
          project.repo
            ? `<a class="btn alt" href="${project.repo}">GitHub</a>`
            : ""
        }

      </div>

    </section>
  `;
}


/* =========================================================
   7. MAIN RENDER FUNCTION
========================================================= */

let last = "";

// Menampilkan halaman utama atau detail proyek
function render() {
  const profile = DATA.profile;

  const project = DATA.projects.find(
    (item) => "#p-" + item.slug === location.hash
  );

  const menuItems = NAV.filter(([id]) => !Array.isArray(DATA[id]) || DATA[id].length);

  // Mengatur bahasa halaman
  document.documentElement.lang = lang;

  // Mengatur elemen header
  $(".logo").textContent = profile.initials;

  $("#lang").textContent = lang === "id" ? "EN" : "ID";

  $("#talk").textContent = T("Mari Berdiskusi", "Let’s Talk");

  // Membuat navigasi
  $("nav").innerHTML = menuItems
    .map(
      (item) => `
        <a href="#${item[0]}">
          ${T(item[1], item[2])}
        </a>
      `
    )
    .join("");

  // Menampilkan konten utama
  $("#app").innerHTML = project
    ? detail(project)
    : home();

  // Menampilkan footer
  $("footer").innerHTML = `
    <h3>${profile.initials} · ${profile.name}</h3>

    <p>
      Building meaningful digital experiences, one project at a time.
    </p>

    <p>
      ${menuItems
        .map(
          (item) => `
            <a href="#${item[0]}">
              ${T(item[1], item[2])}
            </a>
          `
        )
        .join("")}
    </p>

    <div class="row">
      ${social()}
    </div>

    <p>
      © ${new Date().getFullYear()} ${profile.name}
    </p>

    <a href="#top">
      ${T("Kembali ke atas", "Back to top")}
    </a>
  `;

  last = project ? project.slug : "";

  // Mengatur navigasi aktif berdasarkan section yang terlihat
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          document.querySelectorAll("nav a").forEach((link) => {
            link.classList.toggle(
              "on",
              link.hash === "#" + entry.target.id
            );
          });
        }
      });
    },
    {
      rootMargin: "-30% 0px -65% 0px"
    }
  );

  document.querySelectorAll("section[id]").forEach((section) => {
    observer.observe(section);
  });
}


/* =========================================================
   8. NAVIGATION & HASH HANDLING
========================================================= */

// Berpindah ke section atau halaman proyek
const jump = () => {
  const element = document.getElementById(
    location.hash.slice(1)
  );

  if (element) {
    element.scrollIntoView();
  } else {
    scrollTo(0, 0);
  }
};

// Memperbarui halaman ketika hash URL berubah
addEventListener("hashchange", () => {
  const isProject = location.hash.startsWith("#p-");

  if (isProject || last) {
    render();
    jump();
  }
});


/* =========================================================
   9. CLICK EVENT HANDLER
========================================================= */

document.addEventListener("click", (event) => {
  const element = event.target.closest("button, a");
  const menu = $("#menu");

  // Tombol menu navigasi
  if (element === menu) {
    menu.setAttribute(
      "aria-expanded",
      $("nav").classList.toggle("open")
    );

    return;
  }

  // Menutup menu setelah memilih navigasi
  $("nav").classList.remove("open");
  menu.setAttribute("aria-expanded", false);

  if (!element) return;

  // Mengubah bahasa
  if (element.id === "lang") {
    lang = lang === "id" ? "en" : "id";

    try {
      localStorage.lang = lang;
    } catch (e) {}

    const currentScroll = scrollY;

    render();

    scrollTo({
      top: currentScroll,
      behavior: "instant"
    });
  }

  // Memfilter proyek
  if (element.dataset.f) {
    filter = element.dataset.f;

    const currentScroll = scrollY;

    render();

    scrollTo({
      top: currentScroll,
      behavior: "instant"
    });
  }

  // Membuka detail sertifikasi
  if (element.dataset.c) {
    const certification = DATA.certifications[element.dataset.c];
    const dialog = $("#cert");

    dialog.innerHTML = `
      <h3>${t(certification.name)}</h3>

      ${
        certification.image
          ? `<img
              src="${certification.image}"
              alt="${t(certification.name)}"
            >`
          : ""
      }

      <p>
        ${certification.issuer}, ${t(certification.date)}
        <br>
        ${certification.credential ? "ID: " + certification.credential : t(certification.description)}
      </p>

      ${
        certification.verify
          ? `<a href="${certification.verify}">
              ${T("Verifikasi", "Verify")}
            </a>`
          : ""
      }

      ${
        certification.pdf
          ? `<a href="${certification.pdf}" download>PDF</a>`
          : ""
      }

      <form method="dialog">
        <button>${T("Tutup", "Close")}</button>
      </form>
    `;

    dialog.showModal();
  }
});


/* =========================================================
   10. CONTACT FORM SUBMISSION
========================================================= */

document.addEventListener("submit", async (event) => {
  const form = event.target;

  // Abaikan form dialog sertifikasi
  if (form.method === "dialog") return;

  event.preventDefault();

  const status = form.querySelector("[role=status]");
  const button = form.querySelector("button");
  const data = new FormData(form);

  // Memeriksa kolom kosong
  if ([...data.values()].some((value) => !value.trim())) {
    status.textContent = T(
      "Semua kolom wajib diisi.",
      "All fields are required."
    );

    return;
  }

  // Memeriksa konfigurasi endpoint
  if (!DATA.formEndpoint) {
    const to = DATA.social.Email.replace("mailto:", "");
    location.href = `mailto:${to}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(data.get("message") + "\n\n" + data.get("name") + " (" + data.get("email") + ")")}`;

    status.textContent = T(
      "Membuka aplikasi email Anda. Tekan kirim di sana. Jika tidak terbuka, kirim ke " + to,
      "Opening your email app. Press send there. If nothing opens, write to " + to
    );

    return;
  }

  // Menonaktifkan tombol selama proses pengiriman
  button.disabled = true;

  status.textContent = T(
    "Mengirim…",
    "Sending…"
  );

  try {
    const response = await fetch(DATA.formEndpoint, {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) throw 0;

    form.reset();

    status.textContent = T(
      "Pesan terkirim.",
      "Message sent."
    );

  } catch (error) {
    status.textContent = T(
      "Gagal mengirim. Coba lagi atau hubungi lewat email.",
      "Sending failed. Try again or email me."
    );
  }

  button.disabled = false;
});


/* =========================================================
   11. INITIALIZATION
========================================================= */

// Menampilkan halaman ketika website pertama kali dibuka
render();

// Membuka section sesuai hash URL jika tersedia
if (location.hash) {
  jump();
}
