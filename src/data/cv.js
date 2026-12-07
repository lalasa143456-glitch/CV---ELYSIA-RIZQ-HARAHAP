// Data CV terpusat. Ubah nilai di file ini untuk memperbarui isi website.

const campusInfo = {
  // Ganti 'Perguruan Tinggi' dengan nama kampus Anda.
  institution: 'Perguruan Tinggi',
  // Opsional: isi jurusan kuliah Anda (contoh: 'Teknik Informatika'). Biarkan kosong jika belum ingin ditampilkan.
  major: '',
};

export const cvData = {
  personal: {
    name: 'Elysia Rizq Harahp',
    initials: 'ER',
    status: 'Mahasiswa (sedang berkuliah, semester 3)',
    email: 'lalasa143456@gmail.com',
    // Isi dengan URL GitHub lengkap (misal: 'https://github.com/username') agar tombol GitHub otomatis aktif.
    githubUrl: '',
    githubPlaceholderLabel: 'Segera hadir',
    campus: campusInfo.institution,
    major: campusInfo.major,
  },

  summary:
    'Saya adalah mahasiswa semester 3 dengan latar belakang Teknik Komputer Jaringan yang memiliki ketertarikan pada pengembangan web dan Generative AI. Saat ini saya aktif memperdalam kemampuan teknis melalui pelatihan terstruktur serta pengalaman on-the-job training. Saya senang mempelajari teknologi baru dan membangun antarmuka web yang rapi, fungsional, dan nyaman digunakan.',

  navigation: [
    { id: 'tentang', label: 'Tentang' },
    { id: 'pelatihan', label: 'Pelatihan' },
    { id: 'pendidikan', label: 'Pendidikan' },
    { id: 'keahlian', label: 'Keahlian' },
    { id: 'kontak', label: 'Kontak' },
  ],

  trainings: [
    {
      id: 'web-nodejs-react',
      title: 'Pelatihan Pengembangan Web dengan Node.js & React',
      period: 'Durasi 20 hari + OJT (On-the-Job Training)',
      description:
        'Mempelajari dasar hingga praktik pengembangan aplikasi web sisi server dan antarmuka pengguna menggunakan Node.js serta React, dilanjutkan dengan on-the-job training untuk menerapkan materi secara langsung.',
    },
    {
      id: 'generative-ai',
      title: 'Pelatihan Generative AI',
      period: 'Durasi 20 hari',
      description:
        'Mempelajari pengenalan konsep Generative AI, penyusunan prompt yang efektif, serta eksplorasi pemanfaatan teknologi AI generatif untuk mendukung pengembangan solusi digital.',
    },
  ],

  education: [
    {
      id: 'perguruan-tinggi',
      institution: campusInfo.institution,
      detail: campusInfo.major
        ? `${campusInfo.major} · Sedang berkuliah, semester 3`
        : 'Sedang berkuliah, semester 3',
      isCurrent: true,
    },
    {
      id: 'smk-gelora-bekasi',
      institution: 'SMK Gelora Bekasi',
      detail: 'Jurusan Teknik Komputer Jaringan',
      isCurrent: false,
    },
    {
      id: 'smpn-1-babelan',
      institution: 'SMPN 1 Babelan',
      detail: 'Sekolah Menengah Pertama',
      isCurrent: false,
    },
    {
      id: 'sdn-babelan-kota-05',
      institution: 'SD Negeri Babelan Kota 05',
      detail: 'Sekolah Dasar',
      isCurrent: false,
    },
  ],

  skills: [
    'Node.js',
    'React',
    'Pengembangan Web',
    'Generative AI',
    'Teknik Komputer Jaringan',
  ],
};
