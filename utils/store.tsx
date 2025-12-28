import React, { createContext, useContext, useState, useEffect } from 'react';

// Translations
export const translations = {
  id: {
    nav: {
      home: "Beranda",
      highlights: "Sekilas",
      about: "Tentang Kami",
      blog: "Wawasan",
      contact: "Kontak",
      portal: "Masuk Portal",
      backToHome: "Kembali ke Beranda"
    },
    hero: {
      tag: "Sovereign Wealth Fund of Indonesia",
      title: "Daya Anagata",
      title2: "Nusantara",
      subtitle: "Mengonsolidasikan aset strategis bangsa melalui infrastruktur investasi modern untuk kemakmuran Indonesia masa depan.",
      cta_primary: "Pelajari Strategi",
      cta_secondary: "Visi Misi 2025",
      stats: {
        backed: "Gov. Backed",
        reach: "Global Reach",
        secure: "Secure Assets"
      }
    },
    about: {
      badge: "Kilas Fakta",
      title: "Membangun Kedaulatan",
      title_highlight: "Ekonomi Indonesia",
      desc: "Danantara hadir sebagai 'Superholding' yang mengorkestrasi aset BUMN strategis untuk daya ungkit ekonomi nasional.",
      cards: {
        daya: {
          title: "Daya (Energi)",
          desc: "\"Daya\" berarti energi. Melambangkan kekuatan dan energi penggerak yang tak habis-habisnya."
        },
        anagata: {
          title: "Anagata",
          desc: "\"Anagata\" berarti masa depan. Fokus jangka panjang untuk generasi mendatang."
        },
        nusantara: {
          title: "Nusantara",
          desc: "Negara Kesatuan Republik Indonesia. Mencerminkan identitas dan potensi luar biasa NKRI."
        },
        mandate: {
          title: "Mandat Strategis",
          desc: "Meningkatkan efisiensi aset, menarik investasi global, dan memperkuat daya saing Indonesia.",
          stats: ["Good Governance", "High Efficiency", "Global Competitiveness"]
        }
      }
    },
    quote: {
      text: "Semua kekayaan kita harus sebesar-besarnya untuk kepentingan dan kemakmuran rakyat kita (rakyat Indonesia).",
      author: "Presiden Prabowo Subianto",
      context: "Pidato Pelantikan Presiden RI 2024-2029"
    },
    visionMission: {
      vision: {
        title: "Visi",
        desc: "Sebagai pengelola investasi terkemuka, di mana BUMN strategis akan menjadi enabler penempatan investasinya, Danantara Indonesia mendorong transformasi ekonomi Indonesia dengan menumbuhkan badan Sovereign Wealth Fund berskala dunia, mendukung pembangunan nasional dan menciptakan kemakmuran bagi seluruh rakyat Indonesia."
      },
      mission: {
        title: "Misi",
        points: [
            "Mengelola kekayaan negara secara profesional, transparan, dan berkelanjutan sesuai dengan prinsip good governance.",
            "Mendorong kesejahteraan rakyat sebagaimana diamanatkan dalam Pasal 33 Ayat 3 UUD 1945 dan misi Asta Cita."
        ]
      }
    },
    wiki: {
      title: "Tentang Danantara",
      subtitle: "Memahami struktur, sejarah, dan peta jalan Superholding Indonesia.",
      history: {
        title: "Sejarah & Pembentukan",
        content: "Danantara diresmikan oleh Presiden Prabowo Subianto pada tahun 2024 sebagai langkah strategis untuk mengonsolidasikan aset BUMN di luar APBN. Badan ini dirancang untuk menjadi 'Superholding' setara dengan Temasek (Singapura) atau Khazanah (Malaysia), dengan fokus pada penciptaan nilai tambah (value creation) aset negara.",
        date: "20 Oktober 2024 - Pembentukan Resmi"
      },
      leadership: {
        title: "Struktur & Kepemimpinan",
        subtitle: "Dipimpin oleh profesional berpengalaman untuk menjamin tata kelola kelas dunia.",
        list: [
          {
            name: "Prabowo Subianto",
            role: "Presiden Republik Indonesia",
            desc: "Pengarah kebijakan strategis dan pemegang mandat konstitusi pengelolaan kekayaan negara."
          },
          {
            name: "Muliaman Hadad",
            role: "Kepala Badan",
            desc: "Mantan Ketua Dewan Komisioner OJK dan Duta Besar RI untuk Swiss. Membawa pengalaman mendalam di sektor keuangan dan diplomasi ekonomi internasional."
          },
          {
            name: "Kaharuddin Djenod",
            role: "Wakil Kepala Badan",
            desc: "Ahli arsitektur perkapalan dan mantan Direktur Utama PT PAL. Fokus pada industrialisasi dan optimalisasi aset strategis maritim serta infrastruktur."
          }
        ]
      },
      roadmap: {
        title: "Peta Jalan Strategis",
        steps: [
           { year: "2024", title: "Inisiasi & Regulasi", desc: "Pembentukan badan, penerbitan Perpres, dan persiapan transfer aset awal." },
           { year: "2025", title: "Konsolidasi Aset", desc: "Integrasi 7 BUMN raksasa dan peleburan INA (Indonesia Investment Authority) ke dalam ekosistem Danantara." },
           { year: "2026-2028", title: "Value Creation", desc: "Optimalisasi valuasi aset dan penggalangan dana investasi global (FDI) melalui sovereign partnerships." },
           { year: "2029+", title: "Global Superholding", desc: "Mencapai target AUM US$ 982 Miliar dan menjadi salah satu SWF terbesar di dunia." }
        ]
      },
      mechanism: {
        title: "Cara Kerja Ekosistem",
        subtitle: "Visualisasi Alur Nilai Investasi",
        steps: [
          {
            title: "Konsolidasi Aset",
            desc: "Pemerintah mengalihkan aset BUMN strategis (Mandiri, BRI, PLN, Pertamina, dll) ke dalam kelolaan Danantara."
          },
          {
            title: "Penciptaan Nilai",
            desc: "Aset dikelola untuk meningkatkan valuasi dan dijadikan underlying untuk menarik investasi asing."
          },
          {
            title: "Kemitraan Strategis",
            desc: "Danantara bekerjasama dengan Investor Global (SWF Asing, Private Equity) untuk pendanaan proyek skala besar."
          },
          {
            title: "Pertumbuhan Ekonomi",
            desc: "Dana disalurkan ke proyek hilirisasi, infrastruktur, dan teknologi untuk memacu GDP nasional."
          }
        ]
      },
      assets: {
        title: "Aset Kelolaan (AUM)",
        desc: "Portofolio awal Danantara mencakup 7 BUMN raksasa dengan total aset mencapai US$ 600 Miliar.",
        list: ["Bank Mandiri", "Bank Rakyat Indonesia (BRI)", "PLN (Persero)", "Pertamina", "BNI", "Telkom Indonesia", "MIND ID"]
      }
    },
    blog: {
      title: "Wawasan & Berita",
      subtitle: "Kabar terbaru seputar investasi strategis, hilirisasi, dan pertumbuhan ekonomi nasional.",
      categories: {
        all: "Semua",
        news: "Berita Utama",
        analysis: "Analisis Pasar",
        press: "Siaran Pers"
      },
      featured: {
        id: 1,
        title: "Danantara Targetkan Investasi $50 Miliar untuk Ekosistem Baterai EV",
        excerpt: "Langkah agresif untuk mendominasi rantai pasok kendaraan listrik global melalui hilirisasi nikel yang terintegrasi.",
        content: `
          <p class="lead"><strong>Jakarta, Danantara.id</strong> — Badan Pengelola Investasi Daya Anagata Nusantara (Danantara) mengumumkan peta jalan strategis untuk mengamankan posisi Indonesia dalam rantai pasok kendaraan listrik (EV) global.</p>
          <p>Dalam langkah yang belum pernah terjadi sebelumnya, Danantara menargetkan penggalangan dana investasi asing langsung (FDI) sebesar US$ 50 Miliar hingga tahun 2029, yang akan difokuskan sepenuhnya pada pengembangan ekosistem baterai terintegrasi dari hulu ke hilir.</p>
          
          <h3>Hilirisasi Nikel: Kunci Kedaulatan Energi</h3>
          <p>Indonesia memegang cadangan nikel terbesar di dunia. Namun, selama dekade terakhir, nilai tambah yang dihasilkan belum optimal. "Mandat kami jelas," ujar Kepala Badan Danantara, Muliaman Hadad, dalam konferensi pers kemarin. "Kami tidak lagi menjual tanah air dalam bentuk mentah. Kami mengundang dunia untuk membangun pabrik di sini, mentransfer teknologi, dan menciptakan lapangan kerja berkualitas tinggi."</p>
          <blockquote>"Ini bukan sekadar ekonomi, ini tentang martabat bangsa. Kita bergerak dari pengekspor komoditas menjadi pusat industri teknologi tinggi."</blockquote>
          
          <h3>Kolaborasi dengan Raksasa Global</h3>
          <p>Beberapa nama besar telah masuk dalam radar kemitraan strategis, termasuk konsorsium baterai dari Asia Timur dan produsen otomotif Eropa. Danantara akan bertindak sebagai mitra lokal strategis (co-investor), memberikan kepastian hukum dan insentif fiskal yang diperlukan untuk proyek jangka panjang ini.</p>

          <h3>Dampak Ekonomi</h3>
          <p>Diperkirakan inisiatif ini akan menyumbang tambahan 2.5% terhadap PDB nasional pada tahun 2030 dan menciptakan lebih dari 500.000 lapangan kerja baru di sektor manufaktur dan teknologi. Fokus utama pengembangan akan dipusatkan di kawasan industri Sulawesi dan Maluku Utara, yang akan ditransformasi menjadi kawasan industri hijau dengan standar ESG ketat.</p>
        `,
        category: "Berita Utama",
        date: "28 Feb 2025",
        readTime: "5 Menit Baca"
      },
      articles: [
        {
          id: 2,
          title: "Sinergi Global: Danantara dan ADIA Sepakati Kerjasama Infrastruktur Hijau",
          excerpt: "Kemitraan strategis dengan Abu Dhabi Investment Authority untuk pendanaan proyek EBT di IKN.",
          content: `
            <p class="lead"><strong>Abu Dhabi</strong> — Danantara Indonesia resmi menandatangani Nota Kesepahaman (MoU) dengan Abu Dhabi Investment Authority (ADIA) senilai US$ 12 Miliar.</p>
            <p>Kerjasama ini difokuskan pada pengembangan infrastruktur hijau di Ibu Kota Nusantara (IKN) dan proyek Energi Baru Terbarukan (EBT) di seluruh Indonesia. Kesepakatan ini menandai kepercayaan tinggi investor Timur Tengah terhadap iklim investasi Indonesia di bawah payung Danantara.</p>
            <h3>Pembangkit Listrik Tenaga Surya & Angin</h3>
            <p>Dana investasi ini akan dialokasikan untuk pembangunan PLTS Terapung di waduk-waduk strategis dan ladang angin (wind farm) di Sulawesi Selatan. Tujuannya adalah mencapai bauran energi nasional 23% dari EBT pada tahun 2025.</p>
            <h3>Smart City IKN</h3>
            <p>Sebagian dana juga akan digunakan untuk teknologi <em>Smart Grid</em> di IKN, memastikan ibu kota baru beroperasi dengan efisiensi energi maksimal dan emisi karbon nol bersih.</p>
          `,
          category: "Siaran Pers",
          date: "25 Feb 2025",
          readTime: "4 Menit Baca"
        },
        {
          id: 3,
          title: "Analisis: Dampak Konsolidasi Aset BUMN Terhadap Valuasi Pasar",
          excerpt: "Bagaimana pembentukan superholding meningkatkan kepercayaan investor asing terhadap pasar modal Indonesia.",
          content: `
            <p class="lead">Langkah pemerintah menggabungkan 7 BUMN raksasa di bawah Danantara diprediksi akan menciptakan entitas dengan total aset melebihi US$ 600 Miliar.</p>
            <p>Konsolidasi ini bukan sekadar penjumlahan angka, melainkan penciptaan sinergi efisiensi. Analis pasar modal menilai langkah ini akan mengurangi biaya dana (<em>cost of fund</em>) bagi BUMN saat menerbitkan surat utang global.</p>
            <h3>Reaksi Pasar</h3>
            <p>Indeks Harga Saham Gabungan (IHSG) merespons positif dengan kenaikan sektor perbankan dan energi. Investor asing mencatatkan <em>net buy</em> signifikan dalam sepekan terakhir, didorong optimisme transparansi pengelolaan aset negara.</p>
            <blockquote>"Superholding mempermudah investor global. Mereka tidak perlu menganalisis risiko puluhan perusahaan, cukup melihat kredibilitas Danantara sebagai satu pintu masuk." - Analis Senior JP Morgan Indonesia.</blockquote>
          `,
          category: "Analisis Pasar",
          date: "20 Feb 2025",
          readTime: "6 Menit Baca"
        },
        {
          id: 4,
          title: "Transformasi Digital Sektor Perbankan di Bawah Naungan Danantara",
          excerpt: "Roadmap digitalisasi BRI dan Mandiri untuk memperluas inklusi keuangan di Asia Tenggara.",
          content: `
            <p class="lead">Integrasi Bank Mandiri dan BRI ke dalam portofolio Danantara membawa misi baru: ekspansi regional.</p>
            <p>Dengan neraca yang lebih kuat, kedua bank pelat merah ini didorong untuk mengakuisisi bank-bank digital kecil di Asia Tenggara dan memperluas layanan <em>cross-border payment</em>.</p>
            <h3>Super App Keuangan</h3>
            <p>Rencana jangka panjang mencakup penyatuan backend sistem pembayaran untuk efisiensi, sementara frontend tetap mempertahankan identitas masing-masing bank untuk segmen pasar yang berbeda (BRI untuk mikro, Mandiri untuk korporasi).</p>
          `,
          category: "Berita Utama",
          date: "15 Feb 2025",
          readTime: "3 Menit Baca"
        }
      ]
    },
    footer: {
      desc: "Badan Pengelola Investasi Daya Anagata Nusantara. Mengorkestrasi masa depan ekonomi Indonesia.",
      address: "Jl. R.P. Soeroso No.2-4 Jakarta Pusat, 10330, Indonesia",
      subscribe: {
        title: "Dapatkan Berita Terbaru",
        subtitle: "Update terkini mengenai investasi strategis nasional.",
        placeholder: "Alamat Email",
        button: "Berlangganan"
      },
      copyright: "© 2025 Badan Pengelola Investasi Daya Anagata Nusantara (Danantara Indonesia)"
    },
    portal: {
      title: "Portal Investasi",
      subtitle: "Masuk untuk mengakses dashboard manajemen aset.",
      email: "Alamat Email",
      password: "Kata Sandi",
      button: "Masuk ke Dashboard",
      forgot: "Lupa kata sandi?",
      access: "Ajukan Akses Institusi"
    },
    dashboard: {
      sidebar: {
        overview: "Ringkasan",
        assets: "Portofolio",
        analytics: "Analitik",
        reports: "Laporan",
        settings: "Pengaturan",
        logout: "Keluar"
      },
      header: {
        welcome: "Selamat datang, Administrator",
        lastUpdate: "Pembaruan terakhir: Baru saja"
      },
      stats: {
        aum: "Total AUM",
        growth: "Pertumbuhan YoY",
        projects: "Proyek Aktif",
        esg: "Skor ESG"
      },
      charts: {
        performance: "Performa Portofolio",
        allocation: "Alokasi Aset"
      },
      activity: {
        title: "Aktivitas Terbaru",
        items: [
          { id: 1, entity: "PT PLN (Persero)", action: "Penerbitan Green Bond", amount: "$500M", status: "Selesai", date: "2 menit lalu" },
          { id: 2, entity: "Pertamina Geothermal", action: "Suntikan Modal", amount: "$1.2B", status: "Proses", date: "1 jam lalu" },
          { id: 3, entity: "Bank Mandiri", action: "Pembayaran Dividen", amount: "$350M", status: "Selesai", date: "4 jam lalu" },
          { id: 4, entity: "MIND ID", action: "Akuisisi Smelter", amount: "$2.1B", status: "Pending", date: "Kemarin" }
        ]
      },
      portfolio: {
        title: "Portofolio Aset BUMN",
        columns: {
          name: "Nama Entitas",
          sector: "Sektor",
          valuation: "Valuasi",
          performance: "Performa (YTD)",
          status: "Status"
        }
      },
      analytics: {
        title: "Analisis Mendalam",
        metrics: {
          roi: { title: "Return on Investment (ROI)", value: "18.5%", trend: "+2.4%" },
          volatility: { title: "Volatilitas Portofolio", value: "Low", trend: "Stable" },
          alpha: { title: "Alpha (vs Benchmark)", value: "1.25", trend: "+0.15" }
        },
        charts: {
          growth: "Tren Pertumbuhan Modal (5 Tahun)",
          allocation: "Alokasi Sektor Strategis",
          esg: "Metrik Dampak ESG",
          risk: "Peta Panas Risiko (Risk Heatmap)"
        }
      },
      reports: {
        title: "Pusat Dokumen & Intelijen",
        featured: "Laporan Unggulan",
        library: "Perpustakaan Dokumen",
        schedule: "Jadwal Pelaporan",
        categories: {
          all: "Semua",
          financial: "Keuangan",
          impact: "Dampak & ESG",
          regulatory: "Regulasi"
        }
      },
      settings: {
        title: "Pengaturan Akun",
        nav: {
            profile: "Profil Saya",
            security: "Keamanan",
            notifications: "Notifikasi",
            preferences: "Preferensi"
        },
        profile: {
            title: "Informasi Pribadi",
            desc: "Kelola informasi profil dan detail kontak Anda.",
            upload: "Unggah Baru",
            remove: "Hapus",
            form: {
                name: "Nama Lengkap",
                email: "Email",
                role: "Jabatan",
                bio: "Bio Singkat"
            }
        },
        security: {
            title: "Login & Keamanan",
            desc: "Kelola kata sandi dan pengaturan autentikasi 2 langkah.",
            password: "Ubah Kata Sandi",
            twoFactor: "Autentikasi Dua Faktor (2FA)",
            twoFactorDesc: "Tambahkan lapisan keamanan ekstra.",
            sessions: "Sesi Aktif",
            sessionList: "Daftar perangkat yang login ke akun Anda."
        },
        notifications: {
            title: "Preferensi Notifikasi",
            desc: "Pilih notifikasi yang ingin Anda terima.",
            groups: {
                security: "Peringatan Keamanan",
                market: "Pembaruan Pasar",
                system: "Pembaruan Sistem"
            }
        },
        preferences: {
            title: "Tampilan & Bahasa",
            desc: "Sesuaikan pengalaman dashboard Anda.",
            theme: "Tema Aplikasi",
            language: "Bahasa"
        }
      }
    }
  },
  en: {
    nav: {
      home: "Home",
      highlights: "Highlights",
      about: "About Us",
      blog: "Insights",
      contact: "Contact",
      portal: "Login Portal",
      backToHome: "Back to Home"
    },
    hero: {
      tag: "Sovereign Wealth Fund of Indonesia",
      title: "Daya Anagata",
      title2: "Nusantara",
      subtitle: "Consolidating national strategic assets through modern investment infrastructure for Indonesia's future prosperity.",
      cta_primary: "Our Strategy",
      cta_secondary: "Vision 2025",
      stats: {
        backed: "Gov. Backed",
        reach: "Global Reach",
        secure: "Secure Assets"
      }
    },
    about: {
      badge: "Quick Facts",
      title: "Building Economic",
      title_highlight: "Sovereignty",
      desc: "Danantara serves as a 'Superholding' orchestrating strategic SOE assets for national economic leverage.",
      cards: {
        daya: {
          title: "Daya (Power)",
          desc: "\"Daya\" means energy. Symbolizing strength and inexhaustible driving energy for economic transformation."
        },
        anagata: {
          title: "Anagata",
          desc: "\"Anagata\" means future. A long-term focus for future generations."
        },
        nusantara: {
          title: "Nusantara",
          desc: "The Archipelagic State of Indonesia. Reflecting the extraordinary identity and potential of the NKRI."
        },
        mandate: {
          title: "Strategic Mandate",
          desc: "Increasing asset efficiency, attracting global investment, and strengthening Indonesia's competitiveness.",
          stats: ["Good Governance", "High Efficiency", "Global Competitiveness"]
        }
      }
    },
    quote: {
      text: "All our wealth must be used as much as possible for the benefit and prosperity of our people (the people of Indonesia).",
      author: "President Prabowo Subianto",
      context: "Inauguration Speech of the President of RI 2024-2029"
    },
    visionMission: {
      vision: {
        title: "Vision",
        desc: "As a leading investment manager, where strategic SOEs will enable investment placement, Danantara Indonesia drives Indonesia's economic transformation by cultivating a world-class Sovereign Wealth Fund, supporting national development and creating prosperity for all Indonesians."
      },
      mission: {
        title: "Mission",
        points: [
            "Manage state wealth professionally, transparently, and sustainably in accordance with good governance principles.",
            "Encourage people's welfare as mandated in Article 33 Paragraph 3 of the 1945 Constitution and the Asta Cita mission."
        ]
      }
    },
    wiki: {
      title: "About Danantara",
      subtitle: "Understanding the structure, history, and roadmap of Indonesia's Superholding.",
      history: {
        title: "History & Formation",
        content: "Danantara was inaugurated by President Prabowo Subianto in 2024 as a strategic step to consolidate SOE assets outside the state budget (APBN). It is designed to be a 'Superholding' comparable to Temasek (Singapore) or Khazanah (Malaysia), focusing on value creation of state assets.",
        date: "October 20, 2024 - Official Formation"
      },
      leadership: {
        title: "Structure & Leadership",
        subtitle: "Led by experienced professionals to ensure world-class governance.",
        list: [
          {
            name: "Prabowo Subianto",
            role: "President of the Republic of Indonesia",
            desc: "Strategic policy director and holder of the constitutional mandate for state wealth management."
          },
          {
            name: "Muliaman Hadad",
            role: "Head of Agency",
            desc: "Former Chairman of OJK and Ambassador to Switzerland. Brings deep experience in finance and international economic diplomacy."
          },
          {
            name: "Kaharuddin Djenod",
            role: "Deputy Head of Agency",
            desc: "Naval architecture expert and former CEO of PT PAL. Focuses on industrialization and optimization of strategic maritime assets and infrastructure."
          }
        ]
      },
      roadmap: {
        title: "Strategic Roadmap",
        steps: [
           { year: "2024", title: "Initiation & Regulation", desc: "Agency formation, issuance of Presidential Decree, and preparation for initial asset transfer." },
           { year: "2025", title: "Asset Consolidation", desc: "Integration of 7 giant SOEs and merger of INA (Indonesia Investment Authority) into the Danantara ecosystem." },
           { year: "2026-2028", title: "Value Creation", desc: "Asset valuation optimization and global investment fundraising (FDI) through sovereign partnerships." },
           { year: "2029+", title: "Global Superholding", desc: "Achieving US$ 982 Billion AUM target and becoming one of the world's largest SWFs." }
        ]
      },
      mechanism: {
        title: "How It Works",
        subtitle: "Investment Value Flow Visualization",
        steps: [
          {
            title: "Asset Consolidation",
            desc: "Government transfers strategic SOE assets (Mandiri, BRI, PLN, Pertamina, etc.) into Danantara management."
          },
          {
            title: "Value Creation",
            desc: "Assets are managed to increase valuation and used as underlying assets to attract foreign investment."
          },
          {
            title: "Strategic Partnership",
            desc: "Danantara collaborates with Global Investors (Foreign SWFs, Private Equity) for large-scale project funding."
          },
          {
            title: "Economic Growth",
            desc: "Funds are channeled into downstreaming, infrastructure, and technology projects to boost national GDP."
          }
        ]
      },
      assets: {
        title: "Assets Under Management (AUM)",
        desc: "Danantara's initial portfolio includes 7 giant SOEs with total assets reaching US$ 600 Billion.",
        list: ["Bank Mandiri", "Bank Rakyat Indonesia (BRI)", "PLN (Persero)", "Pertamina", "BNI", "Telkom Indonesia", "MIND ID"]
      }
    },
    blog: {
      title: "Insights & News",
      subtitle: "Latest updates on strategic investments, downstreaming, and national economic growth.",
      categories: {
        all: "All",
        news: "Top Stories",
        analysis: "Market Analysis",
        press: "Press Release"
      },
      featured: {
        id: 1,
        title: "Danantara Targets $50 Billion Investment for EV Battery Ecosystem",
        excerpt: "Aggressive move to dominate the global electric vehicle supply chain through integrated nickel downstreaming.",
        content: `
          <p class="lead"><strong>Jakarta, Danantara.id</strong> — The Daya Anagata Nusantara Investment Management Agency (Danantara) has announced a strategic roadmap to secure Indonesia's position in the global electric vehicle (EV) supply chain.</p>
          <p>In an unprecedented move, Danantara targets raising US$ 50 Billion in Foreign Direct Investment (FDI) by 2029, focusing entirely on developing an integrated battery ecosystem from upstream to downstream.</p>
          
          <h3>Nickel Downstreaming: Key to Energy Sovereignty</h3>
          <p>Indonesia holds the world's largest nickel reserves. However, over the past decade, the added value generated has not been optimal. "Our mandate is clear," said Danantara Head, Muliaman Hadad, in a press conference yesterday. "We no longer sell our homeland in raw form. We invite the world to build factories here, transfer technology, and create high-quality jobs."</p>
          <blockquote>"This is not just economics, this is about national dignity. We are moving from a commodity exporter to a center of high-tech industry."</blockquote>
          
          <h3>Collaboration with Global Giants</h3>
          <p>Several big names have entered the radar for strategic partnerships, including battery consortiums from East Asia and European automotive manufacturers. Danantara will act as a strategic local partner (co-investor), providing legal certainty and fiscal incentives required for these long-term projects.</p>
        `,
        category: "Top Stories",
        date: "Feb 28, 2025",
        readTime: "5 Min Read"
      },
      articles: [
        {
          id: 2,
          title: "Global Synergy: Danantara and ADIA Agree on Green Infrastructure Cooperation",
          excerpt: "Strategic partnership with Abu Dhabi Investment Authority for renewable energy funding in IKN.",
          content: `
             <p class="lead"><strong>Abu Dhabi</strong> — Danantara Indonesia officially signed a Memorandum of Understanding (MoU) with the Abu Dhabi Investment Authority (ADIA) worth US$ 12 Billion.</p>
             <p>This cooperation focuses on developing green infrastructure in the Nusantara Capital (IKN) and Renewable Energy (EBT) projects throughout Indonesia. This deal marks the high confidence of Middle Eastern investors in Indonesia's investment climate under the Danantara umbrella.</p>
          `,
          category: "Press Release",
          date: "Feb 25, 2025",
          readTime: "4 Min Read"
        },
        {
          id: 3,
          title: "Analysis: Impact of SOE Asset Consolidation on Market Valuation",
          excerpt: "How the formation of the superholding boosts foreign investor confidence in Indonesia's capital market.",
          content: `
            <p class="lead">The government's move to merge 7 giant SOEs under Danantara is predicted to create an entity with total assets exceeding US$ 600 Billion.</p>
            <p>This consolidation is not just a sum of numbers, but the creation of efficiency synergy. Capital market analysts assess that this step will reduce the cost of funds for SOEs when issuing global debt securities.</p>
          `,
          category: "Market Analysis",
          date: "Feb 20, 2025",
          readTime: "6 Min Read"
        },
        {
          id: 4,
          title: "Digital Transformation of Banking Sector Under Danantara",
          excerpt: "Roadmap for digitalization of BRI and Mandiri to expand financial inclusion across Southeast Asia.",
          content: `
            <p class="lead">The integration of Bank Mandiri and BRI into Danantara's portfolio brings a new mission: regional expansion.</p>
            <p>With a stronger balance sheet, these two state-owned banks are encouraged to acquire small digital banks in Southeast Asia and expand cross-border payment services.</p>
          `,
          category: "Top Stories",
          date: "Feb 15, 2025",
          readTime: "3 Min Read"
        }
      ]
    },
    footer: {
      desc: "Daya Anagata Nusantara Investment Management Agency. Orchestrating Indonesia's economic future.",
      address: "Jl. R.P. Soeroso No.2-4 Central Jakarta, 10330, Indonesia",
      subscribe: {
        title: "Get Latest Updates",
        subtitle: "Latest updates on national strategic investments.",
        placeholder: "Email Address",
        button: "Subscribe"
      },
      copyright: "© 2025 Daya Anagata Nusantara Investment Management Agency (Danantara Indonesia)"
    },
    portal: {
      title: "Investment Portal",
      subtitle: "Login to access asset management dashboard.",
      email: "Email Address",
      password: "Password",
      button: "Access Dashboard",
      forgot: "Forgot password?",
      access: "Request Institution Access"
    },
    dashboard: {
      sidebar: {
        overview: "Overview",
        assets: "Portfolio",
        analytics: "Analytics",
        reports: "Reports",
        settings: "Settings",
        logout: "Logout"
      },
      header: {
        welcome: "Welcome back, Administrator",
        lastUpdate: "Last updated: Just now"
      },
      stats: {
        aum: "Total AUM",
        growth: "YoY Growth",
        projects: "Active Projects",
        esg: "ESG Score"
      },
      charts: {
        performance: "Portfolio Performance",
        allocation: "Asset Allocation"
      },
      activity: {
        title: "Recent Activities",
        items: [
          { id: 1, entity: "PT PLN (Persero)", action: "Green Bond Issuance", amount: "$500M", status: "Completed", date: "2 mins ago" },
          { id: 2, entity: "Pertamina Geothermal", action: "Capital Injection", amount: "$1.2B", status: "Processing", date: "1 hour ago" },
          { id: 3, entity: "Bank Mandiri", action: "Dividend Payout", amount: "$350M", status: "Completed", date: "4 hours ago" },
          { id: 4, entity: "MIND ID", action: "Smelter Acquisition", amount: "$2.1B", status: "Pending", date: "Yesterday" }
        ]
      },
      portfolio: {
        title: "SOE Asset Portfolio",
        columns: {
          name: "Entity Name",
          sector: "Sector",
          valuation: "Valuation",
          performance: "Performance (YTD)",
          status: "Status"
        }
      },
      analytics: {
        title: "Deep Analysis",
        metrics: {
          roi: { title: "Return on Investment (ROI)", value: "18.5%", trend: "+2.4%" },
          volatility: { title: "Portfolio Volatility", value: "Low", trend: "Stable" },
          alpha: { title: "Alpha (vs Benchmark)", value: "1.25", trend: "+0.15" }
        },
        charts: {
          growth: "Capital Growth Trends (5 Years)",
          allocation: "Strategic Sector Allocation",
          esg: "ESG Impact Metrics",
          risk: "Risk Heatmap"
        }
      },
      reports: {
        title: "Document Intelligence Center",
        featured: "Featured Report",
        library: "Document Library",
        schedule: "Reporting Schedule",
        categories: {
          all: "All",
          financial: "Financial",
          impact: "Impact & ESG",
          regulatory: "Regulatory"
        }
      },
      settings: {
        title: "Account Settings",
        nav: {
            profile: "My Profile",
            security: "Login & Security",
            notifications: "Notifications",
            preferences: "Preferences"
        },
        profile: {
            title: "Personal Information",
            desc: "Manage your profile information and contact details.",
            upload: "Upload New",
            remove: "Remove",
            form: {
                name: "Full Name",
                email: "Email Address",
                role: "Job Title",
                bio: "Short Bio"
            }
        },
        security: {
            title: "Login & Security",
            desc: "Manage your password and 2-step verification settings.",
            password: "Change Password",
            twoFactor: "Two-Factor Authentication (2FA)",
            twoFactorDesc: "Add an extra layer of security to your account.",
            sessions: "Active Sessions",
            sessionList: "Devices logged into your account."
        },
        notifications: {
            title: "Notification Preferences",
            desc: "Choose what notifications you want to receive.",
            groups: {
                security: "Security Alerts",
                market: "Market Updates",
                system: "System Updates"
            }
        },
        preferences: {
            title: "Look & Feel",
            desc: "Customize your dashboard experience.",
            theme: "Interface Theme",
            language: "Language"
        }
      }
    }
  }
};

type Language = 'id' | 'en';
type Theme = 'light' | 'dark';
type View = 'landing' | 'portal' | 'wiki' | 'blog' | 'dashboard' | 'blog-detail';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  view: View;
  setView: (view: View) => void;
  t: typeof translations.id;
  selectedArticleId: number | null;
  setSelectedArticleId: (id: number | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('id');
  const [theme, setTheme] = useState<Theme>('dark');
  const [view, setView] = useState<View>('landing');
  const [selectedArticleId, setSelectedArticleId] = useState<number | null>(null);

  // Handle Theme Logic
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const t = translations[language];

  return (
    <AppContext.Provider value={{ language, setLanguage, theme, toggleTheme, view, setView, t, selectedArticleId, setSelectedArticleId }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
