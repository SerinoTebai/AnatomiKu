// ==================== DATA 10 ORGAN TUBUH MANUSIA ====================
const ORGANS_DATA = [
  {
    id: 'otak',
    name: 'Otak',
    latin: 'Encephalon',
    system: 'Saraf',
    icon: '🧠',
    color: 'pink',
    location: 'Rongga tengkorak kepala',
    function: 'Pusat kendali seluruh aktivitas tubuh, mulai dari berpikir, mengingat, merasakan emosi, hingga mengatur gerakan otot dan pernapasan.',
    howItWorks: 'Miliaran sel saraf (neuron) saling mengirim sinyal listrik dan kimiawi dalam hitungan milidetik untuk merespons rangsangan dari pancaindra.',
    fact: 'Otak manusia memiliki sekitar 86 miliar neuron dan menggunakan sekitar 20% dari total energi serta oksigen tubuh meski beratnya hanya 2% dari berat badan.',
    healthTip: 'Tidur cukup 7–8 jam setiap malam, rutin membaca atau belajar hal baru, serta konsumsi makanan kaya omega-3 seperti ikan.'
  },
  {
    id: 'paru',
    name: 'Paru-paru',
    latin: 'Pulmones',
    system: 'Pernapasan',
    icon: '🫁',
    color: 'rose',
    location: 'Rongga dada (kanan dan kiri jantung)',
    function: 'Menukar oksigen dari udara yang dihirup ke dalam aliran darah, sekaligus mengeluarkan karbon dioksida sebagai gas sisa metabolisme.',
    howItWorks: 'Udara masuk melalui trakea menuju jutaan kantung udara kecil bernama alveolus, tempat oksigen berdifusi masuk ke pembuluh darah kapiler.',
    fact: 'Paru-paru kanan memiliki 3 lobus (bagian), sedangkan paru-paru kiri hanya 2 lobus untuk memberi ruang bagi posisi jantung.',
    healthTip: 'Hindari asap rokok dan polusi udara, serta lakukan olahraga aerobik seperti jalan cepat atau berenang secara teratur.'
  },
  {
    id: 'jantung',
    name: 'Jantung',
    latin: 'Cor',
    system: 'Peredaran Darah',
    icon: '🫀',
    color: 'red',
    location: 'Rongga dada bagian tengah agak ke kiri',
    function: 'Memompa darah kaya oksigen ke seluruh jaringan tubuh dan mengalirkan darah yang kaya karbon dioksida menuju paru-paru.',
    howItWorks: 'Empat ruang jantung (serambi dan bilik kanan-kiri) berkontraksi dan berelaksasi secara berirama melalui katup satu arah.',
    fact: 'Dalam sehari, jantung berdetak rata-rata 100.000 kali dan memompa sekitar 7.500 liter darah ke seluruh pembuluh darah.',
    healthTip: 'Batasi makanan tinggi lemak jenuh dan garam berlebih, kelola stres, serta aktif bergerak minimal 30 menit per hari.'
  },
  {
    id: 'hati',
    name: 'Hati',
    latin: 'Hepar',
    system: 'Pencernaan',
    icon: '🤎',
    color: 'amber',
    location: 'Rongga perut kanan atas, tepat di bawah diafragma',
    function: 'Menetralkan racun dalam darah, memproduksi cairan empedu untuk mencerna lemak, serta menyimpan cadangan energi (glikogen) dan vitamin.',
    howItWorks: 'Semua darah dari saluran pencernaan melewati hati terlebih dahulu untuk disaring zat berbahayanya sebelum diedarkan ke seluruh tubuh.',
    fact: 'Hati adalah satu-satunya organ dalam tubuh manusia yang mampu meregenerasi (menumbuhkan kembali) jaringannya yang rusak.',
    healthTip: 'Hindari konsumsi alkohol, jangan sembarangan minum obat tanpa resep dokter, dan jaga berat badan ideal.'
  },
  {
    id: 'lambung',
    name: 'Lambung',
    latin: 'Gaster',
    system: 'Pencernaan',
    icon: '🥣',
    color: 'orange',
    location: 'Rongga perut bagian kiri atas',
    function: 'Menampung makanan sementara, melumatkannya secara mekanis, dan memecah protein menggunakan asam lambung serta enzim pepsin.',
    howItWorks: 'Dinding otot lambung meremas makanan sambil mencampurnya dengan asam klorida (HCl) hingga menjadi bubur halus bernama kimus.',
    fact: 'Asam lambung sangat kuat hingga mampu melarutkan logam tipis, namun dinding lambung terlindungi oleh lapisan lendir (mukus) yang terus diperbarui.',
    healthTip: 'Makan dengan jadwal teratur, kunyah makanan hingga halus, dan kurangi makanan terlalu pedas atau asam saat perut kosong.'
  },
  {
    id: 'pankreas',
    name: 'Pankreas',
    latin: 'Pancreas',
    system: 'Pencernaan',
    icon: '🧬',
    color: 'yellow',
    location: 'Di belakang lambung pada rongga perut bagian atas',
    function: 'Menghasilkan enzim pencernaan untuk memecah karbohidrat, lemak, dan protein, serta memproduksi hormon insulin untuk mengatur gula darah.',
    howItWorks: 'Memiliki fungsi ganda: mengalirkan getah enzim ke usus halus saat makan, dan melepaskan insulin langsung ke darah saat kadar gula naik.',
    fact: 'Pankreas bekerja sebagai kelenjar eksokrin (pencernaan) sekaligus kelenjar endokrin (hormon) dalam satu organ sepanjang ±15 cm.',
    healthTip: 'Kurangi minuman manis tinggi gula dan makanan olahan agar kerja hormon insulin pankreas tidak terbebani.'
  },
  {
    id: 'ginjal',
    name: 'Ginjal',
    latin: 'Ren',
    system: 'Ekskresi',
    icon: '🫘',
    color: 'rose',
    location: 'Dinding belakang rongga perut (kanan dan kiri tulang belakang)',
    function: 'Menyaring limbah metabolisme dan kelebihan air dari darah untuk dibuang sebagai urine, serta menjaga keseimbangan elektrolit dan tekanan darah.',
    howItWorks: 'Sekitar satu juta unit penyaring kecil (nefron) di tiap ginjal menyaring darah, menyerap kembali zat berguna, dan membuang sisanya.',
    fact: 'Setiap hari sepasang ginjal menyaring sekitar 180 liter cairan darah, namun hanya menghasilkan sekitar 1,5 hingga 2 liter urine.',
    healthTip: 'Minum air putih yang cukup (sekitar 8 gelas sehari) dan hindari kebiasaan menahan buang air kecil.'
  },
  {
    id: 'usus_besar',
    name: 'Usus Besar',
    latin: 'Intestinum Crassum',
    system: 'Pencernaan',
    icon: '🌀',
    color: 'amber',
    location: 'Mengelilingi usus halus di rongga perut bagian bawah',
    function: 'Menyerap kembali air dan garam mineral dari sisa makanan yang tidak tercerna, serta membentuk dan menyimpan feses sebelum dikeluarkan.',
    howItWorks: 'Bakteri baik (mikrobioma) di dalam usus besar membantu memfermentasi sisa serat makanan dan memproduksi vitamin K serta vitamin B.',
    fact: 'Panjang usus besar sekitar 1,5 meter dan menjadi rumah bagi triliunan bakteri baik yang penting bagi daya tahan tubuh.',
    healthTip: 'Perbanyak konsumsi sayur, buah, dan biji-bijian kaya serat agar pencernaan lancar dan terhindar dari sembelit.'
  },
  {
    id: 'usus_halus',
    name: 'Usus Halus',
    latin: 'Intestinum Tenue',
    system: 'Pencernaan',
    icon: '🎗️',
    color: 'orange',
    location: 'Rongga perut bagian tengah (di antara lambung dan usus besar)',
    function: 'Menyelesaikan proses pemecahan makanan secara kimiawi dan menyerap 90% nutrisi (karbohidrat, protein, lemak, vitamin) ke aliran darah.',
    howItWorks: 'Permukaan dalamnya dipenuhi lipatan jari-jari mikroskopis bernama vili yang memperluas area penyerapan nutrisi secara maksimal.',
    fact: 'Jika dibentangkan lurus, panjang usus halus orang dewasa mencapai 6 hingga 7 meter dengan luas permukaan sebesar lapangan tenis.',
    healthTip: 'Jaga kebersihan makanan dan minuman untuk mencegah infeksi saluran cerna, serta konsumsi makanan bergizi seimbang.'
  },
  {
    id: 'kandung_kemih',
    name: 'Kandung Kemih',
    latin: 'Vesica Urinaria',
    system: 'Ekskresi',
    icon: '💧',
    color: 'sky',
    location: 'Rongga panggul bagian bawah (di belakang tulang kemaluan)',
    function: 'Menampung urine yang dialirkan dari ginjal melalui ureter sebelum dikeluarkan dari tubuh melalui uretra.',
    howItWorks: 'Dinding otot elastisnya mengembang saat terisi urine, lalu mengirim sinyal saraf ke otak saat kapasitasnya mendekati penuh.',
    fact: 'Kandung kemih orang dewasa mampu menampung sekitar 400 hingga 600 ml urine dengan nyaman.',
    healthTip: 'Segera buang air kecil saat terasa ingin dan jaga kebersihan area saluran kemih untuk mencegah infeksi.'
  }
];

// ==================== DATA 10 SOAL KUIS UMUM ====================
const QUIZ_QUESTIONS = [
  {
    q: 'Organ manakah yang berfungsi sebagai pusat kendali seluruh aktivitas berpikir, gerakan, dan ingatan manusia?',
    options: ['Jantung', 'Otak', 'Hati', 'Paru-paru'],
    answer: 1,
    explanation: 'Otak merupakan pusat sistem saraf yang mengendalikan pikiran, emosi, ingatan, pancaindra, dan gerakan tubuh.'
  },
  {
    q: 'Di dalam organ apakah terjadi pertukaran gas oksigen (O₂) dan karbon dioksida (CO₂) dengan darah?',
    options: ['Lambung', 'Ginjal', 'Paru-paru', 'Pankreas'],
    answer: 2,
    explanation: 'Pertukaran oksigen dan karbon dioksida berlangsung di kantung udara kecil bernama alveolus di dalam paru-paru.'
  },
  {
    q: 'Organ tubuh yang mampu menumbuhkan kembali (meregenerasi) jaringannya yang rusak dan bertugas menetralkan racun adalah...',
    options: ['Hati', 'Usus Halus', 'Kandung Kemih', 'Jantung'],
    answer: 0,
    explanation: 'Hati (hepar) menyaring racun dari darah, menghasilkan cairan empedu, dan memiliki kemampuan regenerasi sel yang unik.'
  },
  {
    q: 'Proses penyerapan sebagian besar sari-sari makanan ke dalam aliran darah terjadi di...',
    options: ['Lambung', 'Usus Besar', 'Usus Halus', 'Ginjal'],
    answer: 2,
    explanation: 'Usus halus memiliki lipatan mikroskopis (vili) yang menyerap sekitar 90% nutrisi makanan ke dalam pembuluh darah.'
  },
  {
    q: 'Hormon insulin yang berfungsi mengatur kadar gula dalam darah diproduksi oleh organ...',
    options: ['Hati', 'Pankreas', 'Ginjal', 'Lambung'],
    answer: 1,
    explanation: 'Pankreas menghasilkan hormon insulin untuk membantu sel tubuh menyerap glukosa sehingga kadar gula darah tetap stabil.'
  },
  {
    q: 'Organ berbentuk seperti kacang yang menyaring limbah metabolisme dari darah untuk membentuk urine adalah...',
    options: ['Ginjal', 'Kandung Kemih', 'Usus Besar', 'Paru-paru'],
    answer: 0,
    explanation: 'Sepasang ginjal menyaring sekitar 180 liter cairan darah per hari dan membuang zat sisa metabolisme melalui urine.'
  },
  {
    q: 'Apa fungsi utama dari usus besar dalam sistem pencernaan manusia?',
    options: ['Memompa darah ke kaki', 'Menyerap kembali air dan membentuk feses', 'Menghasilkan asam lambung', 'Menyaring racun udara'],
    answer: 1,
    explanation: 'Usus besar menyerap sisa air serta garam mineral dari ampas makanan dan memadatkannya menjadi feses.'
  },
  {
    q: 'Jantung manusia memiliki empat ruang yang bekerja memompa darah. Di bagian tubuh manakah letak jantung?',
    options: ['Rongga perut kanan atas', 'Rongga panggul bawah', 'Rongga dada bagian tengah agak ke kiri', 'Di belakang tulang belakang'],
    answer: 2,
    explanation: 'Jantung terletak di rongga dada (toraks) di antara kedua paru-paru dan sedikit condong ke sebelah kiri.'
  },
  {
    q: 'Mengapa dinding lambung tidak ikut hancur meskipun menghasilkan asam klorida (HCl) yang sangat kuat?',
    options: ['Karena lambung terbuat dari tulang rawan', 'Karena dilindungi lapisan lendir (mukus) khusus', 'Karena asam lambung hanya aktif saat tidur', 'Karena dinetralkan oleh udara'],
    answer: 1,
    explanation: 'Sel-sel dinding lambung terus memproduksi lapisan lendir (mukus) pelindung agar jaringan lambung tidak terkikis asam.'
  },
  {
    q: 'Organ berotot elastis di rongga panggul yang berfungsi menampung urine sementara sebelum dikeluarkan disebut...',
    options: ['Ginjal', 'Pankreas', 'Kandung Kemih', 'Usus Halus'],
    answer: 2,
    explanation: 'Kandung kemih menampung urine yang dialirkan dari ginjal melalui saluran ureter hingga siap dikeluarkan.'
  }
];

// ==================== STATE APLIKASI ====================
let state = {
  selectedOrganId: 'otak',
  exploredIds: new Set(['otak']),
  masteredIds: new Set(),
  bestQuizScore: null,
  soundEnabled: true,
  currentFilter: 'all',
  searchQuery: '',
  // Flashcard state
  fcDeck: [...ORGANS_DATA],
  fcIndex: 0,
  fcFlipped: false,
  // Minigame state
  mgActive: false,
  mgQueue: [],
  mgCurrentTarget: null,
  mgScore: 0,
  mgTimeLeft: 45,
  mgInterval: null,
  // Quiz state
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  quizTimerEnabled: true,
  quizTimeLeft: 20,
  quizInterval: null
};

// ==================== WEB AUDIO API (EFEK SUARA RINGAN) ====================
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(type) {
  if (!state.soundEnabled) return;
  try {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.linearRampToValueAtTime(140, now + 0.2);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    }
  } catch (e) {
    // Abaikan jika browser memblokir autoplay audio
  }
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  const btn = document.getElementById('btn-sound');
  btn.textContent = state.soundEnabled ? '🔊' : '🔇';
  if (state.soundEnabled) playTone('click');
}

// ==================== PENYIMPANAN PROGRES (LOCALSTORAGE) ====================
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem('anatomiku_progress'));
    if (saved) {
      if (Array.isArray(saved.explored)) state.exploredIds = new Set(saved.explored);
      if (Array.isArray(saved.mastered)) state.masteredIds = new Set(saved.mastered);
      if (typeof saved.bestQuizScore === 'number') state.bestQuizScore = saved.bestQuizScore;
    }
  } catch (e) {}
  updateStatsUI();
}

function saveProgress() {
  try {
    localStorage.setItem('anatomiku_progress', JSON.stringify({
      explored: Array.from(state.exploredIds),
      mastered: Array.from(state.masteredIds),
      bestQuizScore: state.bestQuizScore
    }));
  } catch (e) {}
  updateStatsUI();
}

function updateStatsUI() {
  document.getElementById('stat-explored').textContent = `${state.exploredIds.size}/10`;
  document.getElementById('stat-mastered').textContent = `${state.masteredIds.size}/10`;
  document.getElementById('stat-quiz').textContent = state.bestQuizScore !== null ? `${state.bestQuizScore}%` : '-';
}

// ==================== MEMUAT FILE SVG EKSTERNAL (assets/tubuh.svg) ====================
async function loadBodySVG() {
  const exploreContainer = document.getElementById('svg-explore-container');
  const mgContainer = document.getElementById('mg-svg-container');

  try {
    const response = await fetch('assets/tubuh.svg');
    if (!response.ok) throw new Error('Gagal memuat SVG');
    const svgText = await response.text();

    // Masukkan ke Mode Eksplorasi
    exploreContainer.innerHTML = svgText;
    // Masukkan salinan ke Mode Mini-Game
    mgContainer.innerHTML = svgText;

    bindExploreSVGEvents();
    bindMiniGameSVGEvents();
    highlightSelectedOrganSVG();
  } catch (err) {
    exploreContainer.innerHTML = `
      <div class="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 text-center">
        Gagal memuat <b>assets/tubuh.svg</b>. Pastikan membuka website melalui Local Server (seperti Live Server di VS Code).
      </div>`;
  }
}

// ==================== NAVIGASI MODE ====================
function switchMode(mode) {
  playTone('click');
  document.querySelectorAll('.mode-section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(`mode-${mode}`).classList.remove('hidden');

  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.remove('bg-teal-600', 'text-white', 'shadow-sm');
    tab.classList.add('text-slate-600', 'hover:bg-slate-200/70');
  });

  const activeTab = document.getElementById(`tab-${mode}`);
  activeTab.classList.add('bg-teal-600', 'text-white', 'shadow-sm');
  activeTab.classList.remove('text-slate-600', 'hover:bg-slate-200/70');

  if (mode === 'flashcard') renderFlashcard();
}

// ==================== MODE 1: EKSPLORASI ORGAN ====================
function bindExploreSVGEvents() {
  const shapes = document.querySelectorAll('#svg-explore-container .organ-shape');
  shapes.forEach(shape => {
    shape.addEventListener('click', () => {
      const organId = shape.getAttribute('data-organ');
      selectOrgan(organId);
    });
  });
}

function selectOrgan(organId) {
  playTone('click');
  state.selectedOrganId = organId;
  state.exploredIds.add(organId);
  saveProgress();

  highlightSelectedOrganSVG();
  renderQuickList();
  renderOrganDetail();
}

function highlightSelectedOrganSVG() {
  const filteredIds = getFilteredOrgans().map(o => o.id);
  const shapes = document.querySelectorAll('#svg-explore-container .organ-shape');

  shapes.forEach(shape => {
    const id = shape.getAttribute('data-organ');
    shape.classList.toggle('active-organ', id === state.selectedOrganId);
    shape.classList.toggle('dimmed', !filteredIds.includes(id));
  });
}

function getFilteredOrgans() {
  return ORGANS_DATA.filter(organ => {
    const matchSys = state.currentFilter === 'all' || organ.system === state.currentFilter;
    const q = state.searchQuery.toLowerCase().trim();
    const matchSearch = !q ||
      organ.name.toLowerCase().includes(q) ||
      organ.function.toLowerCase().includes(q) ||
      organ.system.toLowerCase().includes(q);
    return matchSys && matchSearch;
  });
}

function filterSystem(sys) {
  playTone('click');
  state.currentFilter = sys;

  document.querySelectorAll('.sys-btn').forEach(btn => {
    const isMatch = btn.getAttribute('data-sys') === sys;
    btn.classList.toggle('bg-slate-800', isMatch);
    btn.classList.toggle('text-white', isMatch);
    btn.classList.toggle('font-bold', isMatch);
    btn.classList.toggle('bg-slate-100', !isMatch);
    btn.classList.toggle('text-slate-600', !isMatch);
  });

  const filtered = getFilteredOrgans();
  document.getElementById('explore-badge').textContent = `${filtered.length} Organ Ditampilkan`;

  if (filtered.length > 0 && !filtered.some(o => o.id === state.selectedOrganId)) {
    state.selectedOrganId = filtered[0].id;
    state.exploredIds.add(state.selectedOrganId);
    saveProgress();
  }

  highlightSelectedOrganSVG();
  renderQuickList();
  renderOrganDetail();
}

function handleSearch(val) {
  state.searchQuery = val;
  const filtered = getFilteredOrgans();
  document.getElementById('explore-badge').textContent = `${filtered.length} Organ Ditampilkan`;
  highlightSelectedOrganSVG();
  renderQuickList();
}

function renderQuickList() {
  const container = document.getElementById('organ-quick-list');
  const filtered = getFilteredOrgans();

  if (filtered.length === 0) {
    container.innerHTML = `<p class="col-span-2 text-center text-xs text-slate-400 py-3">Organ tidak ditemukan.</p>`;
    return;
  }

  container.innerHTML = filtered.map(organ => {
    const isSelected = organ.id === state.selectedOrganId;
    const isExplored = state.exploredIds.has(organ.id);
    return `
      <button onclick="selectOrgan('${organ.id}')" class="flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-xs font-semibold transition border ${
        isSelected
          ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
      }">
        <span class="flex items-center gap-1.5 truncate">
          <span>${organ.icon}</span>
          <span class="truncate">${organ.name}</span>
        </span>
        ${isExplored ? `<span class="text-[10px] ${isSelected ? 'text-teal-100' : 'text-teal-600'}">✓</span>` : ''}
      </button>
    `;
  }).join('');
}

function renderOrganDetail() {
  const organ = ORGANS_DATA.find(o => o.id === state.selectedOrganId) || ORGANS_DATA[0];
  const panel = document.getElementById('organ-detail-panel');

  panel.innerHTML = `
    <div class="animate-panel">
      <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-4xl shadow-sm">
            ${organ.icon}
          </div>
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-teal-100 text-teal-800">Sistem ${organ.system}</span>
              <span class="text-xs italic text-slate-400">${organ.latin}</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">${organ.name}</h2>
          </div>
        </div>
        <div class="bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 text-xs">
          <span class="text-slate-400 block font-semibold">Lokasi Anatomi:</span>
          <span class="font-bold text-slate-700">${organ.location}</span>
        </div>
      </div>

      <div class="space-y-5">
        <div>
          <h3 class="text-sm font-extrabold uppercase tracking-wider text-teal-700 mb-1.5 flex items-center gap-1.5">
            <span>⚙️</span> Fungsi Utama
          </h3>
          <p class="text-slate-700 leading-relaxed text-sm sm:text-base">${organ.function}</p>
        </div>

        <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
          <h3 class="text-sm font-extrabold uppercase tracking-wider text-indigo-700 mb-1.5 flex items-center gap-1.5">
            <span>🔬</span> Cara Kerja Singkat
          </h3>
          <p class="text-slate-700 leading-relaxed text-sm">${organ.howItWorks}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="bg-amber-50/80 p-4 rounded-2xl border border-amber-200/80">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1.5">💡 Tahukah Kamu?</h4>
            <p class="text-xs sm:text-sm text-amber-950 leading-relaxed">${organ.fact}</p>
          </div>
          <div class="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200/80">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1.5">🌿 Cara Menjaga Kesehatan</h4>
            <p class="text-xs sm:text-sm text-emerald-950 leading-relaxed">${organ.healthTip}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== MODE 2: KARTU HAFALAN (FLASHCARDS) ====================
function renderFlashcard() {
  const card = state.fcDeck[state.fcIndex];
  const inner = document.getElementById('flashcard-inner');
  inner.classList.remove('is-flipped');
  state.fcFlipped = false;

  document.getElementById('fc-counter').textContent = `${state.fcIndex + 1} / ${state.fcDeck.length}`;
  document.getElementById('fc-system-badge').textContent = `Sistem ${card.system}`;
  document.getElementById('fc-icon').textContent = card.icon;
  document.getElementById('fc-title').textContent = card.name;
  document.getElementById('fc-back-title').textContent = card.name;
  document.getElementById('fc-function').textContent = card.function;
  document.getElementById('fc-fact').textContent = card.fact;

  const isMastered = state.masteredIds.has(card.id);
  const btnMastered = document.getElementById('btn-mark-mastered');
  if (isMastered) {
    btnMastered.innerHTML = '🌟 Sudah Hafal (Batalkan)';
    btnMastered.className = 'px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition shadow-sm';
  } else {
    btnMastered.innerHTML = '✅ Tandai Sudah Hafal';
    btnMastered.className = 'px-5 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-sm hover:bg-emerald-100 transition';
  }
}

function flipCard() {
  playTone('click');
  state.fcFlipped = !state.fcFlipped;
  document.getElementById('flashcard-inner').classList.toggle('is-flipped', state.fcFlipped);
}

function nextCard() {
  playTone('click');
  state.fcIndex = (state.fcIndex + 1) % state.fcDeck.length;
  renderFlashcard();
}

function prevCard() {
  playTone('click');
  state.fcIndex = (state.fcIndex - 1 + state.fcDeck.length) % state.fcDeck.length;
  renderFlashcard();
}

function shuffleFlashcards() {
  playTone('click');
  state.fcDeck = [...ORGANS_DATA].sort(() => Math.random() - 0.5);
  state.fcIndex = 0;
  renderFlashcard();
}

function toggleMastered() {
  const card = state.fcDeck[state.fcIndex];
  if (state.masteredIds.has(card.id)) {
    state.masteredIds.delete(card.id);
    playTone('click');
  } else {
    state.masteredIds.add(card.id);
    playTone('correct');
  }
  saveProgress();
  renderFlashcard();
}

// ==================== MODE 3: MINI-GAME TEBAK LOKASI ====================
function bindMiniGameSVGEvents() {
  const shapes = document.querySelectorAll('#mg-svg-container .organ-shape');
  shapes.forEach(shape => {
    shape.addEventListener('click', () => {
      if (!state.mgActive || !state.mgCurrentTarget) return;
      const clickedId = shape.getAttribute('data-organ');
      handleMiniGameGuess(clickedId);
    });
  });
}

function startMiniGame() {
  playTone('click');
  clearInterval(state.mgInterval);

  state.mgActive = true;
  state.mgQueue = [...ORGANS_DATA].sort(() => Math.random() - 0.5);
  state.mgScore = 0;
  state.mgTimeLeft = 45;

  document.getElementById('mg-score').textContent = `0 / 10`;
  document.getElementById('mg-timer').textContent = `45d`;
  document.getElementById('mg-feedback').textContent = '';
  document.getElementById('btn-start-mg').textContent = '🔄 Ulangi Tantangan';

  nextMiniGameTarget();

  state.mgInterval = setInterval(() => {
    state.mgTimeLeft--;
    document.getElementById('mg-timer').textContent = `${state.mgTimeLeft}d`;
    if (state.mgTimeLeft <= 0) {
      endMiniGame(false);
    }
  }, 1000);
}

function nextMiniGameTarget() {
  if (state.mgQueue.length === 0) {
    endMiniGame(true);
    return;
  }
  state.mgCurrentTarget = state.mgQueue.pop();
  document.getElementById('mg-target-name').textContent = `${state.mgCurrentTarget.icon} ${state.mgCurrentTarget.name}`;
  document.getElementById('mg-target-hint').textContent = `Sistem ${state.mgCurrentTarget.system}`;
}

function handleMiniGameGuess(clickedId) {
  const feedback = document.getElementById('mg-feedback');
  if (clickedId === state.mgCurrentTarget.id) {
    playTone('correct');
    state.mgScore++;
    document.getElementById('mg-score').textContent = `${state.mgScore} / 10`;
    feedback.textContent = `✅ Tepat! Itu adalah ${state.mgCurrentTarget.name}`;
    feedback.className = 'mt-3 text-sm font-bold h-6 text-center text-emerald-600';
    nextMiniGameTarget();
  } else {
    playTone('wrong');
    const wrongOrgan = ORGANS_DATA.find(o => o.id === clickedId);
    feedback.textContent = `❌ Salah! Yang kamu klik adalah ${wrongOrgan ? wrongOrgan.name : 'organ lain'}`;
    feedback.className = 'mt-3 text-sm font-bold h-6 text-center text-rose-600';
  }
}

function endMiniGame(completedAll) {
  state.mgActive = false;
  clearInterval(state.mgInterval);
  document.getElementById('mg-target-name').textContent = completedAll ? '🎉 Selesai Semua!' : '⏰ Waktu Habis!';
  document.getElementById('mg-target-hint').textContent = `Skor akhir kamu: ${state.mgScore} dari 10 organ`;
}

// ==================== MODE 4: KUIS PENGETAHUAN UMUM ====================
function startQuiz() {
  playTone('click');
  clearInterval(state.quizInterval);

  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizTimerEnabled = document.getElementById('quiz-timer-toggle').checked;

  document.getElementById('quiz-start-screen').classList.add('hidden');
  document.getElementById('quiz-result-screen').classList.add('hidden');
  document.getElementById('quiz-active-screen').classList.remove('hidden');

  renderQuizQuestion();
}

function renderQuizQuestion() {
  clearInterval(state.quizInterval);
  state.quizAnswered = false;

  const qData = QUIZ_QUESTIONS[state.quizIndex];
  const progressPct = ((state.quizIndex + 1) / QUIZ_QUESTIONS.length) * 100;

  document.getElementById('quiz-progress-text').textContent = `Soal ${state.quizIndex + 1} dari ${QUIZ_QUESTIONS.length}`;
  document.getElementById('quiz-progress-bar').style.width = `${progressPct}%`;
  document.getElementById('quiz-question').textContent = qData.q;
  document.getElementById('quiz-explanation').classList.add('hidden');
  document.getElementById('btn-next-question').classList.add('hidden');

  const optionsContainer = document.getElementById('quiz-options');
  optionsContainer.innerHTML = qData.options.map((opt, idx) => `
    <button onclick="selectQuizAnswer(${idx})" class="quiz-opt-btn w-full text-left p-4 rounded-2xl border-2 border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 font-semibold text-sm sm:text-base transition flex items-center gap-3">
      <span class="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs shrink-0">${String.fromCharCode(65 + idx)}</span>
      <span>${opt}</span>
    </button>
  `).join('');

  const timerBadge = document.getElementById('quiz-timer-badge');
  if (state.quizTimerEnabled) {
    timerBadge.classList.remove('hidden');
    state.quizTimeLeft = 20;
    document.getElementById('quiz-time-left').textContent = state.quizTimeLeft;
    state.quizInterval = setInterval(() => {
      state.quizTimeLeft--;
      document.getElementById('quiz-time-left').textContent = state.quizTimeLeft;
      if (state.quizTimeLeft <= 0) {
        clearInterval(state.quizInterval);
        selectQuizAnswer(-1); // Waktu habis
      }
    }, 1000);
  } else {
    timerBadge.classList.add('hidden');
  }
}

function selectQuizAnswer(selectedIdx) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;
  clearInterval(state.quizInterval);

  const qData = QUIZ_QUESTIONS[state.quizIndex];
  const isCorrect = selectedIdx === qData.answer;
  if (isCorrect) {
    state.quizScore++;
    playTone('correct');
  } else {
    playTone('wrong');
  }

  const buttons = document.querySelectorAll('.quiz-opt-btn');
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.remove('hover:border-teal-500', 'hover:bg-teal-50/40');
    if (idx === qData.answer) {
      btn.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-900');
    } else if (idx === selectedIdx && !isCorrect) {
      btn.classList.add('border-rose-500', 'bg-rose-50', 'text-rose-900');
    } else {
      btn.classList.add('opacity-60');
    }
  });

  document.getElementById('quiz-explanation-text').textContent = qData.explanation;
  document.getElementById('quiz-explanation').classList.remove('hidden');

  const nextBtn = document.getElementById('btn-next-question');
  nextBtn.textContent = state.quizIndex === QUIZ_QUESTIONS.length - 1 ? 'Lihat Hasil Akhir 🏆' : 'Soal Selanjutnya ➡️';
  nextBtn.classList.remove('hidden');
}

function nextQuestion() {
  playTone('click');
  state.quizIndex++;
  if (state.quizIndex < QUIZ_QUESTIONS.length) {
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
}

function showQuizResult() {
  document.getElementById('quiz-active-screen').classList.add('hidden');
  document.getElementById('quiz-result-screen').classList.remove('hidden');

  const finalPct = Math.round((state.quizScore / QUIZ_QUESTIONS.length) * 100);
  if (state.bestQuizScore === null || finalPct > state.bestQuizScore) {
    state.bestQuizScore = finalPct;
    saveProgress();
  }

  document.getElementById('result-score').textContent = finalPct;
  document.getElementById('result-detail').textContent = `${state.quizScore} Benar dari ${QUIZ_QUESTIONS.length} Soal`;

  const emoji = finalPct >= 80 ? '🏆' : finalPct >= 60 ? '👏' : '📚';
  const subtitle = finalPct >= 80
    ? 'Luar biasa! Pemahaman anatomi organ tubuhmu sangat baik.'
    : finalPct >= 60
      ? 'Bagus! Terus berlatih agar semakin menguasai seluruh materi.'
      : 'Jangan menyerah! Coba pelajari kembali kartu hafalan dan eksplorasi organ.';

  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-subtitle').textContent = subtitle;
}

// ==================== INISIALISASI ====================
document.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  renderQuickList();
  renderOrganDetail();
  loadBodySVG();
});
