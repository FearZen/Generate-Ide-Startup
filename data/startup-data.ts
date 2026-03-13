export const TECHNOLOGIES = [
    "AI",
    "Blockchain",
    "SaaS",
    "Cloud Platform",
    "Machine Learning",
    "Otomasi",
    "Web3",
    "Data Analytics",
    "IoT",
    "Mobile App Platform",
    "Alat Produktivitas",
    "Developer Tools",
    "Metaverse",
    "Quantum Computing",
    "Deep Learning",
    "Generative AI",
    "Large Language Model (LLM)",
    "No-code/Low-code",
    "Decentralized Network",
    "Zero-knowledge Proof",
    "API-first Architecture",
    "Neural Networks",
    "Edge Computing",
    "Biometric Security",
    "Natural Language Processing",
    "Computer Vision",
];

export const INDUSTRIES = [
    "Food Delivery",
    "Transportasi",
    "Pendidikan",
    "Gaming",
    "Pet Care",
    "Fitness",
    "Keuangan",
    "Produktivitas",
    "E-commerce",
    "Travel",
    "Remote Work",
    "Gaya Hidup Digital",
    "Kesehatan Mental",
    "Logistik",
    "Sustainability",
    "Clean Energy",
    "AgriTech",
    "EdTech",
    "FinTech",
    "PropTech (Properti)",
    "Gig Economy",
    "Social Networking",
    "Cybersecurity",
    "Home Improvement",
    "Personal Branding",
    "Waste Management",
];

export const TARGET_USERS = [
    "Developer",
    "Mahasiswa",
    "Freelancer",
    "Pekerja Remote",
    "Anak Kos",
    "Pengusaha Startup",
    "Pecinta Kucing",
    "Gamers",
    "Orang yang sering begadang",
    "Orang yang malas meeting",
    "Digital Nomad",
    "Karyawan Korporat yang burnout",
    "Influencer Mikro",
    "Penikmat Mie Instan",
    "Content Creator",
    "Manager HR yang pusing",
    "Social Media Manager",
    "Wannabe Influencer",
    "Budak Korporat SCBD",
    "Bapak-bapak Grup WA",
    "Ibu-ibu Arisan Online",
    "Fresh Graduate yang tersesat",
    "Trader Kripto yang Floating",
    "Solo Entrepreneur",
];

export const PROBLEMS = [
    "lupa unmute saat meeting",
    "begadang terlalu sering",
    "terlalu banyak notifikasi Slack",
    "lupa makan saat coding",
    "meeting terlalu banyak",
    "susah fokus saat kerja remote",
    "kaos kaki sering hilang sebelah",
    "pusing mikirin deployment",
    "kecanduan scroll TikTok",
    "kehabisan ide konten",
    "merasa bersalah karena tidak produktif",
    "internet mati saat push code",
    "kucing duduk di atas keyboard",
    "stres karena backlog numpuk",
    "bingung mau makan apa",
    "postur tubuh bungkuk karena kebanyakan duduk",
    "sosial media battery cepat habis",
    "lupa password akun penting",
    "merasa overwhelmed dengan email masuk",
    "susah cari parkir di mal",
    "overthinking sebelum tidur",
    "kebanyakan subscribe layanan streaming tapi tidak ditonton",
    "bingung cara pake printer",
    "sakit punggung permanen",
];

export const TWISTS = {
    developer: [
        "yang sering coding sampai jam 3 pagi",
        "yang selalu bilang 'works on my machine'",
        "yang trauma dengan error 'undefined is not a function'",
        "yang hobi koleksi mechanical keyboard",
        "yang punya 50+ tab Chrome terbuka terkait StackOverflow",
        "yang benci PHP tapi diam-diam masih pake",
        "yang kalau ditanya estimasi selalu bilang 'sebentar lagi'",
        "yang lupa cara pake CSS centering",
        "yang nama variabelnya masih 'temp' atau 'data1'",
    ],
    remoteWork: [
        "yang kalau Zoom meeting lupa unmute",
        "yang pura-pura koneksi jelek saat meeting membosankan",
        "yang kerja pakai kemeja tapi bawahannya celana kolor",
        "yang sering terdistraksi suara tukang bakso lewat",
        "yang baru bangun 5 menit sebelum daily stand-up",
        "yang kalau share screen tidak sengaja memperlihatkan tab yang aneh",
        "yang lebih rajin update status Slack daripada kerjaan",
        "yang suka 'brb' tapi sebenarnya tidur siang",
    ],
    lifestyle: [
        "yang suka makan mie instan setiap tanggal tua",
        "yang sering lupa minum air putih",
        "yang selalu bilang 'nanti saja' tapi akhirnya panik",
        "yang sering menunda pekerjaan sampai menit terakhir",
        "yang hobi beli buku tapi cuma jadi pajangan",
        "yang beli membership gym tapi cuma dateng sekali buat foto",
        "yang sering check-out belanjaan saat jam 2 pagi",
        "yang selalu merasa kurang kaya tiap liat postingan orang di LinkedIn",
        "yang kalau ditanya kabar jawabnya 'lagi sibuk banget' padahal nonton Netflix",
    ],
    gaming: [
        "yang main game sampai subuh meskipun besok ada meeting pagi",
        "yang bilang 'last game' tapi malah main 5 match lagi",
        "yang hobi beli game di Steam tapi tidak pernah dimainkan",
        "yang kalau kalah bilang lawannya nge-cheat",
        "yang rajin grinding item virtual tapi malas bangun pagi",
        "yang nyalahin lag setiap kali mati",
        "yang habis gaji buat gacha karakter bintang 5",
        "yang sok pro padahal masih rank paling bawah",
    ],
};

export const USER_CONTEXT: Record<string, { industries: string[]; twistCategory: keyof typeof TWISTS }> = {
    Developer: {
        industries: ["Developer Tools", "Produktivitas", "SaaS", "Otomasi", "Cybersecurity"],
        twistCategory: "developer",
    },
    "Pekerja Remote": {
        industries: ["Remote Work", "Produktivitas", "Cloud Platform", "Logistik"],
        twistCategory: "remoteWork",
    },
    Gamers: {
        industries: ["Gaming", "Digital Nomad", "Social Networking"],
        twistCategory: "gaming",
    },
    Mahasiswa: {
        industries: ["Pendidikan", "Gaya Hidup Digital", "EdTech"],
        twistCategory: "lifestyle",
    },
    "Anak Kos": {
        industries: ["Food Delivery", "Logistik", "Gaya Hidup Digital", "Waste Management"],
        twistCategory: "lifestyle",
    },
    Freelancer: {
        industries: ["Keuangan", "Produktivitas", "SaaS", "FinTech", "Gig Economy"],
        twistCategory: "remoteWork",
    },
    "Pecinta Kucing": {
        industries: ["Pet Care", "IoT", "Home Improvement"],
        twistCategory: "lifestyle",
    },
    "Digital Nomad": {
        industries: ["Travel", "Remote Work", "Gaya Hidup Digital", "Sustainability"],
        twistCategory: "remoteWork",
    },
    "Pengusaha Startup": {
        industries: ["SaaS", "Keuangan", "Developer Tools", "FinTech", "PropTech (Properti)"],
        twistCategory: "developer",
    },
    "Orang yang sering begadang": {
        industries: ["Food Delivery", "Gaya Hidup Digital", "Fitness", "Mental Health"],
        twistCategory: "lifestyle",
    },
    "Orang yang malas meeting": {
        industries: ["Produktivitas", "Otomasi", "Remote Work", "Cybersecurity"],
        twistCategory: "remoteWork",
    },
    "Karyawan Korporat yang burnout": {
        industries: ["Kesehatan Mental", "Fitness", "Travel", "Sustainability"],
        twistCategory: "lifestyle",
    },
    "Influencer Mikro": {
        industries: ["E-commerce", "Gaya Hidup Digital", "SaaS", "Social Networking", "Personal Branding"],
        twistCategory: "lifestyle",
    },
    "Penikmat Mie Instan": {
        industries: ["Food Delivery", "Gaya Hidup Digital", "AgriTech"],
        twistCategory: "lifestyle",
    },
    "Content Creator": {
        industries: ["Gaya Hidup Digital", "Personal Branding", "Gaming", "Social Networking"],
        twistCategory: "lifestyle",
    },
    "Manager HR yang pusing": {
        industries: ["Produktivitas", "SaaS", "Kesehatan Mental"],
        twistCategory: "remoteWork",
    },
    "Social Media Manager": {
        industries: ["E-commerce", "Social Networking", "Personal Branding"],
        twistCategory: "lifestyle",
    },
    "Wannabe Influencer": {
        industries: ["Gaya Hidup Digital", "Fitness", "E-commerce"],
        twistCategory: "lifestyle",
    },
    "Budak Korporat SCBD": {
        industries: ["Keuangan", "FinTech", "PropTech (Properti)", "Fitness"],
        twistCategory: "remoteWork",
    },
    "Bapak-bapak Grup WA": {
        industries: ["Home Improvement", "AgriTech", "Waste Management"],
        twistCategory: "lifestyle",
    },
    "Ibu-ibu Arisan Online": {
        industries: ["Keuangan", "E-commerce", "Social Networking"],
        twistCategory: "lifestyle",
    },
    "Fresh Graduate yang tersesat": {
        industries: ["Pendidikan", "Gaya Hidup Digital", "EdTech"],
        twistCategory: "lifestyle",
    },
    "Trader Kripto yang Floating": {
        industries: ["Keuangan", "FinTech", "Cybersecurity"],
        twistCategory: "gaming",
    },
    "Solo Entrepreneur": {
        industries: ["SaaS", "Gig Economy", "Produktivitas"],
        twistCategory: "remoteWork",
    },
};

export const THEMATIC_NAMES = {
    tech: {
        prefixes: ["Dev", "Code", "Bit", "Cloud", "Neo", "Zen", "Smart", "Flow", "Web", "App", "Quantum", "Cyber", "Data", "Logic", "Mute", "Sync", "Link", "Pixel", "Meta", "Neural"],
        suffixes: ["AI", "Tech", "Labs", "Flow", "Go", "Now", "Box", "Ly", "Ify", "Mantap", "Bit", "Node", "Link", "Mate", "Fix", "Dash", "Hub", "Base", "Core", "Grid"]
    },
    food: {
        prefixes: ["Snack", "Kopi", "Indo", "Nusa", "Yum", "Makan", "Lezat", "Rasa", "Saji", "Lapar", "Indo", "Piring", "Indon", "Sedap", "Gurih"],
        suffixes: ["Snack", "Fuel", "Maju", "Pedia", "Buddy", "Hub", "Lapak", "Enak", "Fuel", "Go", "Bite", "Fix", "Box", "Yum", "Rasa"]
    },
    animal: {
        prefixes: ["Cat", "Paw", "Meow", "Pet", "Dog", "Bulu", "Kucing", "Paw", "Tail", "Pet", "Fur", "Zoot"],
        suffixes: ["Ride", "Buddy", "Zone", "Flow", "Go", "Hub", "Pedia", "Care", "Mate", "Paw", "Tail"]
    },
    general: {
        prefixes: ["Idea", "Sleep", "Box", "Hub", "Link", "Nusa", "Smart", "Zen", "Fix", "Solo", "Turbo", "Vibe", "Mood", "Flex", "Prime", "Peak"],
        suffixes: ["Fuel", "Flow", "Less", "Go", "Now", "Box", "Labs", "Karya", "Maju", "Mantap", "Pedia", "Buddy", "Zone", "Mate", "Base", "Fix", "Link"]
    }
};

export const INVESTOR_COMMENTS = [
    "Ini mungkin benar-benar bisa mendapatkan pendanaan Seri A.",
    "Investor terlihat bingung tetapi langsung mengeluarkan buku cek.",
    "Seseorang di ruangan ini mulai mencatat ide tersebut dengan antusias.",
    "Investor diam selama 10 detik sebelum tertawa dan berkata 'I am in'.",
    "Pitch ini membuat satu investor keluar dari ruangan untuk menelepon partnernya.",
    "Ini sangat absurd sehingga mungkin akan menjadi unicorn dalam 6 bulan.",
    "Saya belum pernah melihat kombinasi seburuk ini, tapi saya menyukainya.",
    "Apakah ini legal? Kalau iya, saya ingin berinvestasi.",
    "Ini adalah solusi untuk masalah yang sebenarnya tidak ada. Sempurna.",
    "Pasar untuk ini sangat niche, tapi sangat loyal. Mari kita diskusikan valuasi.",
    "Valuasi kalian terlalu rendah, saya beri $10M buat 5% saham saja.",
    "Tolong jangan ceritakan ini ke kompetitor kalian.",
    "Ini adalah ide paling jenius sekaligus paling bodoh yang pernah saya dengar.",
    "Kelihatannya kalian butuh tidur, bukan pendanaan. Tapi ayo ambil uang saya.",
    "Pivot sedikit ke Web3 dan kita bisa IPO minggu depan.",
    "Saya tidak peduli dengan teknologinya, saya suka logonya.",
    "Model bisnisnya mana? Oh tidak ada? Saya suka kejujuran kalian.",
    "Apakah ini menggunakan AI? Yes? Oke, saya ikut.",
];
