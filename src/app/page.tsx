"use client";

import { useState } from "react";

/* ───────── Icon Components ───────── */
function SettingIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#00abbf" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#00abbf" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#00abbf" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function SupportIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#00abbf" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#00abbf" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function PlayStoreIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 512 512" fill="currentColor">
      <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.4c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 384 512" fill="currentColor">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-62.1 24-72.5-24 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

/* ───────── Main Page ───────── */
export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const features = [
    {
      icon: <SettingIcon />,
      title: "Mudah Digunakan",
      desc: "Antarmuka yang intuitif memudahkan guru untuk mengelola proses pembelajaran.",
    },
    {
      icon: <DownloadIcon />,
      title: "Modul Lengkap",
      desc: "Berbagai materi dan alat bantu yang mendukung berbagai metode pengajaran.",
    },
    {
      icon: <UsersIcon />,
      title: "Makan Bergizi Gratis",
      desc: "Modul terbaru untuk support pemerintah monitoring Makan Bergizi Gratis.",
    },
    {
      icon: <SupportIcon />,
      title: "24hrs Chat Support",
      desc: "Kami Siap Melayani Anda kapan saja, di mana saja.",
    },
  ];

  const solutions = [
    {
      title: "Sistem Terintegrasi",
      desc: "Semua modul saling terhubung dalam satu platform terpadu.",
    },
    {
      title: "Software as a Service",
      desc: "Berbasis cloud, akses kapan saja tanpa instalasi rumit.",
    },
    {
      title: "Whatsapp Notifikasi",
      desc: "Notifikasi otomatis langsung ke WhatsApp orang tua dan guru.",
    },
    {
      title: "Secure & Reliable",
      desc: "Keamanan data tingkat enterprise untuk melindungi informasi sekolah.",
    },
    {
      title: "Edu Pay",
      desc: "Sistem pembayaran digital yang terintegrasi untuk kemudahan transaksi.",
    },
    {
      title: "Multi Level Education",
      desc: "Mendukung semua jenjang pendidikan dari SD hingga SMA/SMK.",
    },
    {
      title: "Multi Kurikulum",
      desc: "Kompatibel dengan berbagai kurikulum termasuk Kurikulum Merdeka.",
    },
    {
      title: "Multi User",
      desc: "Mendukung berbagai peran: admin, guru, siswa, dan wali murid.",
    },
  ];

  const faqs = [
    {
      q: "Apa itu Nusa School?",
      a: "Nusa School adalah aplikasi manajemen pendidikan yang dirancang untuk membantu sekolah dalam mengelola kegiatan akademik dan administrasi secara digital, mulai dari kurikulum, KBM, penilaian, absensi, hingga raport.",
    },
    {
      q: "Bagaimana cara mendaftar di aplikasi Nusa School?",
      a: "Anda dapat mendaftar melalui website resmi kami atau mengunduh aplikasi melalui Google Play Store dan App Store. Setelah itu, ikuti langkah pendaftaran dengan memasukkan kode sekolah yang telah diberikan.",
    },
    {
      q: "Apakah aplikasi Nusa School bisa digunakan di semua perangkat?",
      a: "Ya, Nusa School tersedia di berbagai platform termasuk Android, iOS, dan dapat diakses melalui web browser di perangkat desktop manapun.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* ══════ NAVBAR ══════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="site-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-bold text-dark">
                Nusa <span className="text-primary">School</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm font-medium text-dark hover:text-primary transition-colors">
                Home
              </a>
              <a href="#about" className="text-sm font-medium text-gray-text hover:text-primary transition-colors">
                About
              </a>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="flex items-center gap-2 bg-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                  <PlayStoreIcon />
                  Google Play
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                  <AppleIcon />
                  App Store
                </a>
              </div>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenu ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenu && (
            <div className="md:hidden pb-4 border-t border-gray-100">
              <div className="flex flex-col gap-3 pt-4">
                <a href="#home" className="text-sm font-medium text-dark px-2 py-1" onClick={() => setMobileMenu(false)}>
                  Home
                </a>
                <a href="#about" className="text-sm font-medium text-gray-text px-2 py-1" onClick={() => setMobileMenu(false)}>
                  About
                </a>
                <div className="flex gap-2 pt-2">
                  <a href="#" className="flex items-center gap-2 bg-dark text-white px-4 py-2.5 rounded-xl text-xs font-medium">
                    <PlayStoreIcon />
                    Google Play
                  </a>
                  <a href="#" className="flex items-center gap-2 bg-dark text-white px-4 py-2.5 rounded-xl text-xs font-medium">
                    <AppleIcon />
                    App Store
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* ══════ HERO SECTION ══════ */}
      <section
        id="home"
        className="relative pt-28 md:pt-36 pb-24 md:pb-32 overflow-hidden bg-gradient-to-br from-white via-cyan-50/30 to-white"
      >
        {/* Decorative circles */}
        <div className="circle-decoration w-72 h-72 -top-20 -right-20 opacity-60" />
        <div className="circle-decoration w-96 h-96 -bottom-32 -left-32 opacity-40" />

        <div className="site-container relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left text */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-dark">
                Platform{" "}
                <span className="gradient-text">Aplikasi Pendidikan</span>
              </h1>
              <p className="mt-6 text-base md:text-lg text-gray-text leading-relaxed max-w-xl mx-auto lg:mx-0">
                Mempermudah sekolah, guru, siswa, wali murid dan staff dalam
                monitoring kegiatan sehari-hari, baik itu Kurikulum, kegiatan
                belajar mengajar (KBM), penilaian, raport, absensi, cuti dan
                lainnya.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
                <a
                  href="#"
                  className="flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-2xl font-semibold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
                >
                  <PlayStoreIcon />
                  Google Play
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-dark text-white px-6 py-3.5 rounded-2xl font-semibold hover:bg-gray-800 transition-colors"
                >
                  <AppleIcon />
                  App Store
                </a>
              </div>

              {/* Stats */}
              <div className="mt-10 flex gap-10 justify-center lg:justify-start">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    100+
                  </div>
                  <div className="text-sm text-gray-text mt-1">
                    School Active
                  </div>
                </div>
                <div className="w-px bg-gray-200" />
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    50+
                  </div>
                  <div className="text-sm text-gray-text mt-1">
                    Modul Active
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Phone mockup */}
            <div className="flex-1 flex justify-center items-center relative">
              <div className="phone-frame">
                <div className="phone-screen">
                  <div className="text-center" style={{ padding: '24px' }}>
                    <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(0,171,191,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <span style={{ color: '#00abbf', fontWeight: 700, fontSize: 24 }}>N</span>
                    </div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#1b1117' }}>Nusa School</p>
                    <p style={{ fontSize: 12, color: '#6c757d', marginTop: 4 }}>Platform Pendidikan</p>
                    <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div style={{ height: 12, background: '#f3f4f6', borderRadius: 9999, width: '100%' }} />
                      <div style={{ height: 12, background: 'rgba(0,171,191,0.15)', borderRadius: 9999, width: '75%' }} />
                      <div style={{ height: 12, background: '#f3f4f6', borderRadius: 9999, width: '83%' }} />
                      <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                        <div style={{ height: 64, background: 'rgba(0,171,191,0.1)', borderRadius: 12 }} />
                        <div style={{ height: 64, background: '#ecfeff', borderRadius: 12 }} />
                        <div style={{ height: 64, background: '#ecfeff', borderRadius: 12 }} />
                        <div style={{ height: 64, background: 'rgba(0,171,191,0.1)', borderRadius: 12 }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Curved divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-16 md:h-24">
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              fill="white"
              opacity=".25"
            />
            <path
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
              fill="white"
              opacity=".5"
            />
            <path
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* ══════ FEATURES - WHY CHOOSE US ══════ */}
      <section id="about" className="py-20 md:py-28 bg-white">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Keunggulan Kami
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark mt-3">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-gray-text mt-4 text-base">
              Solusi pendidikan terbaik untuk sekolah modern
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="feature-card bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm"
              >
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-dark mb-3">{f.title}</h3>
                <p className="text-sm text-gray-text leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ SOLUTIONS ══════ */}
      <section className="py-20 md:py-28 bg-gray-light">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Solusi Kami
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark mt-3">
              Bagaimana Kami Dapat Membantu?
            </h2>
            <p className="text-gray-text mt-4 text-base">
              Fitur lengkap untuk mengelola seluruh kebutuhan pendidikan
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((s, i) => (
              <div
                key={i}
                className="feature-card bg-white rounded-2xl p-6 border border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircleIcon />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark text-base mb-2">
                      {s.title}
                    </h3>
                    <p className="text-sm text-gray-text leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Multi Platform badge */}
          <div className="mt-10 flex justify-center">
            <div className="bg-white rounded-2xl px-8 py-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <CheckCircleIcon />
              <div>
                <h3 className="font-bold text-dark">Multi Platform</h3>
                <p className="text-sm text-gray-text">
                  Tersedia di Windows, Android, dan iOS
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ STATS SECTION ══════ */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="circle-decoration w-64 h-64 -top-16 -right-16 opacity-40" />
        <div className="site-container relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Phone mockup */}
            <div className="flex-1 flex justify-center items-center relative">
              <div className="phone-frame">
                <div className="phone-screen">
                  <div style={{ padding: 20, width: '100%' }}>
                    <div style={{ color: '#00abbf', fontWeight: 700, fontSize: 18, marginBottom: 12, textAlign: 'center' }}>Dashboard</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div style={{ background: 'rgba(0,171,191,0.1)', borderRadius: 12, padding: 12, textAlign: 'left' }}>
                        <div style={{ fontSize: 12, color: '#6c757d' }}>Siswa Aktif</div>
                        <div style={{ fontWeight: 700, color: '#1b1117', fontSize: 14 }}>1,234</div>
                      </div>
                      <div style={{ background: '#ecfeff', borderRadius: 12, padding: 12, textAlign: 'left' }}>
                        <div style={{ fontSize: 12, color: '#6c757d' }}>Guru Aktif</div>
                        <div style={{ fontWeight: 700, color: '#1b1117', fontSize: 14 }}>89</div>
                      </div>
                      <div style={{ background: 'rgba(0,171,191,0.1)', borderRadius: 12, padding: 12, textAlign: 'left' }}>
                        <div style={{ fontSize: 12, color: '#6c757d' }}>Kelas</div>
                        <div style={{ fontWeight: 700, color: '#1b1117', fontSize: 14 }}>42</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Dotted decoration */}
              <div style={{ position: 'absolute', right: -32, top: '25%', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, opacity: 0.3 }}>
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: '#00abbf' }} />
                ))}
              </div>
            </div>

            {/* Right stats text */}
            <div className="flex-1">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                Statistik Kami
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-dark mt-3">
                Dipercaya Oleh Banyak Sekolah
              </h2>
              <p className="text-gray-text mt-4 leading-relaxed">
                Platform kami telah digunakan oleh berbagai sekolah di seluruh
                Indonesia untuk mengelola kegiatan pendidikan secara efisien.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="bg-gray-light rounded-2xl p-6">
                  <div className="text-3xl font-bold text-primary">100+</div>
                  <div className="text-sm text-gray-text mt-1">Sekolah</div>
                </div>
                <div className="bg-gray-light rounded-2xl p-6">
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-gray-text mt-1">Modul</div>
                </div>
                <div className="bg-gray-light rounded-2xl p-6">
                  <div className="text-3xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-gray-text mt-1">Pengguna</div>
                </div>
                <div className="bg-gray-light rounded-2xl p-6">
                  <div className="text-3xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-gray-text mt-1">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ DOWNLOAD CTA ══════ */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-primary to-primary-dark relative overflow-hidden">
        <div className="circle-decoration w-96 h-96 -top-48 -right-48 bg-white/5" />
        <div className="circle-decoration w-72 h-72 -bottom-36 -left-36 bg-white/5" />

        <div className="site-container relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Download Aplikasi Sekarang
          </h2>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto text-base leading-relaxed">
            Dapatkan kemudahan mengelola kegiatan pendidikan sekolah Anda.
            Tersedia di Google Play dan App Store secara gratis.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <a
              href="#"
              className="flex items-center gap-3 bg-white text-dark px-6 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              <PlayStoreIcon />
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider text-gray-text">
                  Get it on
                </div>
                <div className="text-sm font-bold">Google Play</div>
              </div>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 bg-white text-dark px-6 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              <AppleIcon />
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider text-gray-text">
                  Download on the
                </div>
                <div className="text-sm font-bold">App Store</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ══════ FAQ SECTION ══════ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="site-container">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Left side */}
            <div className="flex-1">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                FAQ
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-dark mt-3">
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="text-gray-text mt-4 leading-relaxed">
                Temukan jawaban dari pertanyaan yang paling umum tentang
                Nusa School.
              </p>

              {/* Decorative illustration */}
              <div className="mt-8 hidden lg:block">
                <div className="w-64 h-64 bg-primary/5 rounded-3xl flex items-center justify-center">
                  <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#00abbf" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right - FAQ Accordions */}
            <div className="flex-1 w-full space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="faq-item">
                  <button
                    className="w-full flex items-center justify-between p-5 text-left"
                    onClick={() => toggleFaq(i)}
                  >
                    <span className="font-semibold text-dark pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown open={openFaq === i} />
                  </button>
                  <div
                    className={`faq-answer ${openFaq === i ? "open" : ""}`}
                    style={{
                      maxHeight: openFaq === i ? "500px" : "0",
                      padding: openFaq === i ? "0 20px 20px" : "0 20px",
                    }}
                  >
                    <p className="text-gray-text text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════ FINAL CTA ══════ */}
      <section className="py-20 md:py-28 bg-gray-light">
        <div className="site-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            Gunakan dimana saja &amp; kapanpun
          </h2>
          <p className="text-gray-text mt-4 max-w-2xl mx-auto leading-relaxed">
            Akses platform pendidikan terlengkap dari perangkat apa saja.
            Mulai kelola sekolah Anda secara digital hari ini.
          </p>
          <div className="mt-8">
            <a
              href="#"
              className="inline-block bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
            >
              Coba Demo Gratis
            </a>
          </div>
        </div>
      </section>

      {/* ══════ FOOTER ══════ */}
      <footer className="bg-dark text-white py-12">
        <div className="site-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-bold">
                Nusa <span className="text-primary">School</span>
              </span>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              {/* Instagram */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* YouTube */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="YouTube"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 text-center">
            <p className="text-white/50 text-sm">
              Copyright &copy; nusaschool.com. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
