import { tr } from '../lib/i18n.js'

/* Simulated conversational tutor ("Tanya Tim").
   Intent-matching over English, Bahasa Melayu and Malaysian "rojak" mixes.
   Every reply nudges the student to think first — it never just dumps answers. */

const BM_MARKERS = /\b(saya|aku|tak|tidak|kenapa|macam|mana|apa|boleh|nak|faham|cikgu|tolong|jadi|bahagi|darab|soalan|jawapan|ni|tu|lah|je|ke|kan|belajar|hari)\b/i

const has = (s, re) => re.test(s)

const PHOTO = {
  lower: {
    read: '3(x − 2) = 12',
    first: [
      { label: ['Expand the bracket', 'Kembangkan kurungan'], next: 'photo_expand' },
      { label: ['Divide both sides by 3', 'Bahagi kedua-dua belah dengan 3'], next: 'photo_divide' },
      { label: ['No idea 😅', 'Tak tahu 😅'], next: 'photo_hint' },
    ],
  },
  spm: {
    read: 'x² − 4x − 12 = 0',
    first: [
      { label: ['Factorise it', 'Faktorkan'], next: 'photo_q_factor' },
      { label: ['Use the formula', 'Guna rumus'], next: 'photo_q_formula' },
      { label: ['No idea 😅', 'Tak tahu 😅'], next: 'photo_q_hint' },
    ],
  },
  primary: {
    read: '¾ × 20',
    first: [
      { label: ['Divide 20 by 4', 'Bahagi 20 dengan 4'], next: 'photo_p_div' },
      { label: ['Multiply 20 by 3', 'Darab 20 dengan 3'], next: 'photo_p_mul' },
      { label: ['No idea 😅', 'Tak tahu 😅'], next: 'photo_p_hint' },
    ],
  },
  tunas: {
    read: '4 + 2',
    first: [
      { label: ['6', '6'], next: 'photo_t_ok' },
      { label: ['5', '5'], next: 'photo_t_no' },
    ],
  },
}

export function suggestions(packId, lang) {
  const t = (en, ms) => tr(en, ms, lang)
  const base = {
    tunas: [t('Read me a story question 📖', 'Bacakan soalan cerita 📖'), t('Let’s count! 🔢', 'Jom membilang! 🔢'), t('What is a syllable?', 'Apa itu suku kata?')],
    primary: [t('Why do we divide first in fractions?', 'Kenapa bahagi dulu dalam pecahan?'), t('Quiz me on fractions', 'Uji saya tentang pecahan'), t('What should I study today?', 'Apa patut saya belajar hari ini?')],
    lower: [
      'Cikgu, saya tak faham kenapa negative bahagi negative jadi positive 😭',
      t('Quiz me on algebraic formulae', 'Uji saya tentang rumus algebra'),
      t('Just give me the answer', 'Bagi jawapan je'),
      t('What should I study today?', 'Apa patut saya belajar hari ini?'),
    ],
    spm: [
      t('How ready am I for SPM Maths?', 'Sejauh mana saya bersedia untuk SPM Matematik?'),
      t('Why is minus times minus plus?', 'Kenapa negatif darab negatif jadi positif?'),
      t('I’m stressed about SPM', 'Saya stres pasal SPM'),
    ],
  }
  return base[packId] || base.lower
}

/**
 * @returns {{ replies: Array<{text?:string, widget?:object}>, chips?: Array<{label:string, send?:string}>, pending?: string }}
 */
export function reply(input, ctx) {
  const { packId, lang: uiLang, name, pending, pack } = ctx
  const raw = (input || '').trim()
  const s = raw.toLowerCase()
  const lang = raw.startsWith('__') ? uiLang : BM_MARKERS.test(s) ? 'ms' : uiLang
  const t = (en, ms) => tr(en, ms, lang)
  const rojak = BM_MARKERS.test(s) && /\b(negative|positive|why|because|formula|answer|study|understand)\b/i.test(s)

  /* ---------- multi-turn continuations & chip actions ---------- */
  if (raw.startsWith('__') && raw !== '__photo__') {
    const key = raw.slice(2)
    if (key === 'quiz') return quizReply(pack, t)
    if (key === 'quiz_km') return quizReply(pack, t, 'km')
    const r = continuation(key, t, packId, name)
    if (r) return r
  }

  /* ---------- photo ---------- */
  if (raw === '__photo__') {
    const p = PHOTO[packId] || PHOTO.lower
    return {
      replies: [
        { widget: { type: 'photo', pack: packId } },
        { text: t(`Got it — I can read: \`${p.read}\`. Before I help, what do you think the first move is?`, `Okey — saya boleh baca: \`${p.read}\`. Sebelum saya bantu, apa langkah pertama pada pendapat kamu?`) },
      ],
      chips: p.first.map((c) => ({ label: t(c.label[0], c.label[1]), send: '__' + c.next })),
      pending: 'photo',
    }
  }

  /* ---------- negative × negative ---------- */
  if (has(s, /(neg|negatif|minus|tolak).*(neg|negatif|minus|tolak)|negative.*positive|negatif.*positif|−.*−/)) {
    const intro = rojak
      ? 'Soalan bagus! 😄 Ramai orang tanya ni. Jom kita tengok pattern dia dulu — I won’t just tell you the rule.'
      : t('Great question — lots of people wonder this. Let’s discover it from a pattern instead of memorising a rule.', 'Soalan yang bagus — ramai tertanya-tanya. Jom kita temui melalui corak, bukan menghafal peraturan.')
    return {
      replies: [
        { text: intro },
        { widget: { type: 'pattern' } },
        { text: t('Each line goes up by 2. So what should `−1 × −2` be?', 'Setiap baris naik sebanyak 2. Jadi `−1 × −2` patut jadi berapa?') },
      ],
      chips: [{ label: '2', send: '__neg_ok' }, { label: '−2', send: '__neg_no' }, { label: '0', send: '__neg_no' }],
      pending: 'neg',
    }
  }

  /* ---------- just give me the answer ---------- */
  if (has(s, /(give|bagi|beri|tell).*(answer|jawapan)|jawapan (je|sahaja)|just.*answer|answer key|skema/)) {
    return {
      replies: [{ text: t(
        'I could… but you’d forget it by tomorrow, and your exam won’t have me in it. 😉 Deal: I give you **one hint**, you try. Still stuck? I’ll walk through the whole thing — no judgement.',
        'Boleh… tapi kamu akan lupa esok, dan peperiksaan tak ada saya di dalamnya. 😉 Jom buat perjanjian: saya beri **satu petunjuk**, kamu cuba. Masih tersekat? Saya akan terangkan sepenuhnya — tiada siapa menghakimi.',
      ) }],
      chips: [
        { label: t('Deal — hint please', 'Setuju — beri petunjuk'), send: '__hint' },
        { label: t('Just show me this time', 'Tunjuk sajalah kali ini'), send: '__showme' },
      ],
      pending: 'answer',
    }
  }

  /* ---------- Kimia: redox / voltaic vs electrolytic ---------- */
  if (has(s, /(redox|redoks|voltaic|elektrolisis|electrolysis|sel kimia|anod|katod|anode|cathode|e°|elektrod)/)) {
    return {
      replies: [
        { text: t('Two rules lock in **F5 Ch 1 Redox Equilibrium** forever:\n1. **AN OX & RED CAT never change** — Oxidation is *always* at the Anode, Reduction is *always* at the Cathode.\n2. Only the **(+/−) sign** flips: in a **Voltaic Cell** (produces electricity), the Anode is **(−)**; in an **Electrolytic Cell**, the Anode is wired to **(+)** of the battery.', 'Dua peraturan mengunci **Bab 1 T5 Keseimbangan Redoks**:\n1. **ANOD = Pengoksidaan & KATOD = Penurunan tidak pernah berubah**.\n2. Hanya tanda **(+/−)** bertukar: dalam **Sel Kimia**, Anod ialah terminal **(−)**; dalam **Sel Elektrolisis**, Anod disambung ke terminal **(+)** bateri.') },
        { text: t('Quick check — in a Zn–Cu Daniell cell (`E° Zn = −0.76 V`, `E° Cu = +0.34 V`), which metal is the anode?', 'Semakan pantas — dalam sel Daniell Zn–Cu (`E° Zn = −0.76 V`, `E° Cu = +0.34 V`), logam manakah anod?') },
      ],
      chips: [{ label: t('Zinc (more negative E°)', 'Zink (E° lebih negatif)'), send: '__km_zn_ok' }, { label: t('Copper (+0.34 V)', 'Kuprum (+0.34 V)'), send: '__km_zn_no' }],
    }
  }

  /* ---------- Kimia: thermochemistry / exothermic ΔH ---------- */
  if (has(s, /(thermo|termokimia|exotherm|eksotermik|endotherm|endotermik|Δh|delta h|haba tindak balas|kalorimetri)/)) {
    return {
      replies: [
        { text: t('Think of your bank account vs the shopkeeper! In an **exothermic** reaction, the chemicals **spend (release) heat** into the water — so the water thermometer goes **UP**, while the chemicals’ stored energy goes **DOWN** (`ΔH < 0`, negative).', 'Bayangkan akaun bank bahan kimia! Dalam tindak balas **eksotermik**, bahan kimia **membebaskan haba** ke dalam air — maka bacaan termometer air **NAIK**, tetapi kandungan tenaga bahan kimia **BERKURANG** (`ΔH < 0`, negatif).') },
      ],
      chips: [{ label: t('Quiz me on Chemistry', 'Uji saya soalan Kimia'), send: '__quiz_km' }],
    }
  }

  /* ---------- Kimia: mole / acid / salt / organic / polymer / periodic / bond / rate ---------- */
  if (has(s, /(kimia|chemistry|\bmol\b|\bmole\b|stoikio|stoichio|asid|acid|alkali|garam|\bsalt\b|ikatan|\bbond\b|karbon|alkana|alkena|alkohol|ester|polimer|polymer|kadar|collision|perlanggaran|jadual berkala|periodic|isotop|aloi|alloy|sabun|detergen)/)) {
    if (has(s, /(quiz|uji|test me|soalan|question|latih)/)) return quizReply(pack, t, 'km')
    return {
      replies: [
        { text: t('Love this KSSM Chemistry topic! Before I give you a full explanation, want a **30-second core rule** or an **exam-style practice question** to see where you stand?', 'Topik Kimia KSSM yang sangat penting! Sebelum saya terangkan panjang lebar, kamu nak **peraturan teras 30 saat** atau **satu soalan gaya SPM** dahulu?') },
      ],
      chips: [
        { label: t('30-second core rule', 'Peraturan teras 30 saat'), send: '__km_idea' },
        { label: t('3-step calculation recipe', 'Resipi 3 langkah pengiraan'), send: '__km_steps' },
        { label: t('Quiz me on Chemistry', 'Uji saya soalan Kimia'), send: '__quiz_km' },
      ],
    }
  }

  /* ---------- plan ---------- */
  if (has(s, /(what|apa).*(study|learn|belajar|buat)|today|hari ini|plan|rancang/)) {
    return {
      replies: [
        { text: t(`Here’s what I’d do today, ${name}:`, `Ini cadangan saya untuk hari ini, ${name}:`) },
        { widget: { type: 'plan' } },
        { text: t('It’s built from your mistakes this week, what’s fading from memory, and your teacher’s current topic.', 'Ia dibina daripada kesilapan kamu minggu ini, perkara yang semakin dilupakan, dan topik semasa guru kamu.') },
      ],
      chips: [{ label: t('Start it ▶', 'Mula ▶'), action: 'session' }, { label: t('Something shorter', 'Sesuatu yang lebih pendek'), send: '__short' }],
    }
  }

  /* ---------- exam readiness ---------- */
  if (has(s, /(spm|uasa|exam|periksa|ready|sedia)/)) {
    const ex = pack.exam
    return {
      replies: [
        { widget: { type: 'exam' } },
        { text: ex?.spm
          ? t('Honest take: **B+ now, A− is realistic**. The fastest marks are in Quadratics (roots) and Matrices — both are about small, repeatable slips, not big gaps.', 'Pandangan jujur: **B+ sekarang, A− realistik**. Markah paling cepat ada dalam Kuadratik (punca) dan Matriks — kedua-duanya tentang silap kecil yang berulang, bukan jurang besar.')
          : t('You’re on track. Two Form 1 gaps are holding back your Form 2 marks — fixing them lifts 3 chapters at once.', 'Kamu di landasan yang betul. Dua jurang Tingkatan 1 menahan markah Tingkatan 2 kamu — membaikinya meningkatkan 3 bab sekaligus.') },
      ],
      chips: [{ label: t('Make me a 2-week plan', 'Buatkan pelan 2 minggu'), send: '__twoweek' }, { label: t('Start today’s session', 'Mula sesi hari ini'), action: 'session' }],
    }
  }

  /* ---------- feelings ---------- */
  if (has(s, /(stress|stres|tired|penat|takut|scared|sad|sedih|anxious|risau|give up|putus asa)/)) {
    return {
      replies: [{ text: t(
        `That’s really normal, ${name}, especially this close to exams. You don’t have to do a full session today. Want a calm 5-minute one, or just one question to keep your rhythm going?`,
        `Itu perkara biasa, ${name}, terutamanya dekat dengan peperiksaan. Kamu tak perlu buat sesi penuh hari ini. Nak sesi tenang 5 minit, atau satu soalan sahaja untuk kekalkan rentak?`,
      ) }, { text: t(
        'And if it’s feeling heavy often, your guru kaunseling is there for exactly this. (Your chats with me are private — your teacher only sees learning progress.)',
        'Dan jika rasa berat selalu, guru kaunseling ada untuk perkara ini. (Perbualan kamu dengan saya adalah peribadi — guru hanya nampak kemajuan pembelajaran.)',
      ) }],
      chips: [{ label: t('Calm 5 minutes', 'Tenang 5 minit'), send: '__short' }, { label: t('One question', 'Satu soalan'), send: '__quiz' }],
    }
  }

  /* ---------- quiz ---------- */
  if (has(s, /(quiz|uji|test me|soalan|question|latih)/)) {
    return quizReply(pack, t)
  }

  /* ---------- confused ---------- */
  if (has(s, /(confus|don.?t understand|tak faham|tidak faham|keliru|susah|hard|difficult|stuck|tersekat|why do we|kenapa)/)) {
    return {
      replies: [{ text: t('Let’s untangle it. Which part feels confusing?', 'Jom kita leraikan. Bahagian mana yang mengelirukan?') }],
      chips: [
        { label: t('The big idea', 'Idea utama'), send: '__idea' },
        { label: t('The steps', 'Langkah-langkah'), send: '__steps' },
        { label: t('The question wording', 'Ayat soalan'), send: '__wording' },
      ],
      pending: 'confused',
    }
  }

  /* ---------- greeting ---------- */
  if (has(s, /^(hi|hello|hey|hai|helo|assalamualaikum|salam|selamat)/)) {
    return {
      replies: [{ text: t(`Hi ${name}! 👋 What are we figuring out today?`, `Hai ${name}! 👋 Apa yang kita nak fikirkan hari ini?`) }],
      chips: suggestions(packId, lang).slice(0, 3).map((x) => ({ label: x, send: x })),
    }
  }

  /* ---------- fallback ---------- */
  return {
    replies: [{ text: t(
      'Good question! Before I explain — tell me what you’ve tried so far. Even a messy first step helps me see how you’re thinking. ✍️',
      'Soalan yang bagus! Sebelum saya terangkan — beritahu apa yang kamu dah cuba. Langkah pertama yang bersepah pun membantu saya faham cara kamu berfikir. ✍️',
    ) }],
    chips: [
      { label: t('I haven’t started', 'Saya belum mula'), send: '__hint' },
      { label: t('📷 Snap the question', '📷 Tangkap gambar soalan'), send: '__photo__' },
    ],
  }
}

function quizReply(pack, t, subj = 'mt') {
  const pool = Object.values(pack.questions).filter((q) => q.subj === subj && !q.visualOptions && !q.shapeOptions && !q.word && !q.fig && !q.figure)
  const q = pool[Math.floor(Math.random() * pool.length)] || Object.values(pack.questions)[0]
  return {
    replies: [{ text: t('Here’s one. No pressure — wrong answers teach me more about you than right ones. 🙂', 'Ini satu soalan. Tiada tekanan — jawapan salah memberitahu saya lebih banyak tentang kamu. 🙂') }, { widget: { type: 'quiz', qid: q.id } }],
  }
}

function continuation(key, t, packId, name) {
  switch (key) {
    /* photo — lower secondary */
    case 'photo_expand':
      return { replies: [{ text: t('That works! `3x − 6 = 12`. What’s your next move?', 'Boleh! `3x − 6 = 12`. Langkah seterusnya?') }], chips: [{ label: t('Add 6 to both sides', 'Tambah 6 pada kedua-dua belah'), send: '__photo_e2' }, { label: t('Subtract 6', 'Tolak 6'), send: '__photo_e2x' }], pending: 'photo' }
    case 'photo_e2x':
      return { replies: [{ text: t('Careful — the 6 is being *subtracted*, so we undo it by *adding*. Try again?', 'Hati-hati — 6 sedang *ditolak*, jadi kita songsangkan dengan *menambah*. Cuba lagi?') }], chips: [{ label: t('Add 6 to both sides', 'Tambah 6 pada kedua-dua belah'), send: '__photo_e2' }], pending: 'photo' }
    case 'photo_e2':
      return { replies: [{ text: t('`3x = 18`. And finally…?', '`3x = 18`. Dan akhirnya…?') }], chips: [{ label: 'x = 6', send: '__photo_done' }, { label: 'x = 15', send: '__photo_e2x2' }], pending: 'photo' }
    case 'photo_e2x2':
      return { replies: [{ text: t('x is being *multiplied* by 3 — so divide, don’t subtract. 😉', 'x sedang *didarab* dengan 3 — jadi bahagi, bukan tolak. 😉') }], chips: [{ label: 'x = 6', send: '__photo_done' }], pending: 'photo' }
    case 'photo_divide':
      return { replies: [{ text: t('Smart — that’s actually the faster route! `x − 2 = 4`. Now?', 'Bijak — itu sebenarnya cara yang lebih pantas! `x − 2 = 4`. Sekarang?') }], chips: [{ label: 'x = 6', send: '__photo_done' }, { label: 'x = 2', send: '__photo_e2x2b' }], pending: 'photo' }
    case 'photo_e2x2b':
      return { replies: [{ text: t('2 is being subtracted from x, so add 2 to both sides: `x = 4 + 2`.', '2 ditolak daripada x, jadi tambah 2 pada kedua-dua belah: `x = 4 + 2`.') }], chips: [{ label: 'x = 6', send: '__photo_done' }], pending: 'photo' }
    case 'photo_hint':
      return { replies: [{ text: t('Look at the left side: 3 is *multiplying* the bracket. What’s the opposite of multiplying by 3?', 'Lihat sebelah kiri: 3 sedang *mendarab* kurungan. Apakah songsangan darab dengan 3?') }], chips: [{ label: t('Divide by 3', 'Bahagi dengan 3'), send: '__photo_divide' }], pending: 'photo' }
    case 'photo_done':
      return { replies: [{ text: t(`**x = 6** ✓ Check: \`3(6 − 2) = 12\` ✓\n\nNotice something, ${name}? You solved it — I only asked questions. 😎 I’ve added this to your Mistake Book as a “solved with guidance” item.`, `**x = 6** ✓ Semak: \`3(6 − 2) = 12\` ✓\n\nPerasan tak, ${name}? Kamu yang selesaikan — saya cuma bertanya. 😎 Saya tambah ini dalam Buku Silap sebagai item “selesai dengan bimbingan”.`) }], chips: [{ label: t('Give me a similar one', 'Beri soalan serupa'), send: '__quiz' }] }

    /* photo — SPM */
    case 'photo_q_factor':
      return { replies: [{ text: t('Good choice for this one. Find two numbers: product **−12**, sum **−4**.', 'Pilihan baik untuk soalan ini. Cari dua nombor: hasil darab **−12**, hasil tambah **−4**.') }], chips: [{ label: '−6 and 2', send: '__photo_q2' }, { label: '6 and −2', send: '__photo_qx' }, { label: '−3 and 4', send: '__photo_qx' }], pending: 'photo' }
    case 'photo_q_formula':
      return { replies: [{ text: t('That always works! But check first: can it factorise? It’s quicker in Paper 1. Two numbers: product −12, sum −4?', 'Itu sentiasa berfungsi! Tapi semak dulu: boleh difaktorkan? Lebih cepat dalam Kertas 1. Dua nombor: hasil darab −12, hasil tambah −4?') }], chips: [{ label: '−6 and 2', send: '__photo_q2' }, { label: '6 and −2', send: '__photo_qx' }], pending: 'photo' }
    case 'photo_q_hint':
      return { replies: [{ text: t('It’s a quadratic = 0. First try factorising: two numbers that multiply to −12 and add to −4.', 'Ini kuadratik = 0. Cuba faktorkan dulu: dua nombor yang hasil darabnya −12 dan hasil tambahnya −4.') }], chips: [{ label: '−6 and 2', send: '__photo_q2' }, { label: '6 and −2', send: '__photo_qx' }], pending: 'photo' }
    case 'photo_qx':
      return { replies: [{ text: t('Product −12 ✓ but the sum is **+4**, not −4. Swap the signs?', 'Hasil darab −12 ✓ tapi hasil tambahnya **+4**, bukan −4. Tukar tanda?') }], chips: [{ label: '−6 and 2', send: '__photo_q2' }], pending: 'photo' }
    case 'photo_q2':
      return { replies: [{ text: t('So `(x − 6)(x + 2) = 0`. Now the roots — careful, this is the step you slip on most:', 'Jadi `(x − 6)(x + 2) = 0`. Sekarang puncanya — hati-hati, ini langkah yang paling kerap kamu tergelincir:') }], chips: [{ label: 'x = 6, x = −2', send: '__photo_q_done' }, { label: 'x = −6, x = 2', send: '__photo_q_slip' }], pending: 'photo' }
    case 'photo_q_slip':
      return { replies: [{ text: t('There it is 👀 — solve each bracket: `x − 6 = 0 → x = 6`. Don’t read it off.', 'Itu dia 👀 — selesaikan setiap kurungan: `x − 6 = 0 → x = 6`. Jangan baca terus.') }], chips: [{ label: 'x = 6, x = −2', send: '__photo_q_done' }], pending: 'photo' }
    case 'photo_q_done':
      return { replies: [{ text: t('**x = 6 or x = −2** ✓ — full marks. You did every step yourself. 💪', '**x = 6 atau x = −2** ✓ — markah penuh. Kamu buat setiap langkah sendiri. 💪') }], chips: [{ label: t('Another SPM-style one', 'Satu lagi gaya SPM'), send: '__quiz' }] }

    /* photo — primary */
    case 'photo_p_div':
      return { replies: [{ text: t('Yes! 20 ÷ 4 = **5**. That’s one quarter. How many quarters do we need?', 'Ya! 20 ÷ 4 = **5**. Itu satu suku. Berapa suku yang kita perlukan?') }], chips: [{ label: '3', send: '__photo_p2' }, { label: '4', send: '__photo_px' }], pending: 'photo' }
    case 'photo_p_mul':
      return { replies: [{ text: t('That works too, but numbers get big! Try dividing first: 20 ÷ 4 = ?', 'Boleh juga, tapi nombor jadi besar! Cuba bahagi dulu: 20 ÷ 4 = ?') }], chips: [{ label: '5', send: '__photo_p_div' }], pending: 'photo' }
    case 'photo_p_hint':
      return { replies: [{ text: t('The bottom number is 4 — split 20 into 4 equal groups. How many in each?', 'Nombor bawah ialah 4 — bahagi 20 kepada 4 kumpulan sama. Berapa dalam setiap satu?') }], chips: [{ label: '5', send: '__photo_p_div' }], pending: 'photo' }
    case 'photo_px':
      return { replies: [{ text: t('Look at the top number of ¾ — that’s how many groups we take.', 'Lihat nombor atas bagi ¾ — itulah bilangan kumpulan yang kita ambil.') }], chips: [{ label: '3', send: '__photo_p2' }], pending: 'photo' }
    case 'photo_p2':
      return { replies: [{ text: t('3 × 5 = **15** ✓ You did it! 🎉', '3 × 5 = **15** ✓ Kamu berjaya! 🎉') }], chips: [{ label: t('Another one!', 'Satu lagi!'), send: '__quiz' }] }

    /* photo — tunas */
    case 'photo_t_ok':
      return { replies: [{ text: t('Yes! 4 + 2 = 6 🎉', 'Ya! 4 + 2 = 6 🎉') }] }
    case 'photo_t_no':
      return { replies: [{ text: t('Let’s count together: 4… 5, 6!', 'Jom kira sama-sama: 4… 5, 6!') }], chips: [{ label: '6', send: '__photo_t_ok' }], pending: 'photo' }

    /* negative pattern */
    case 'neg_ok':
      return { replies: [{ text: t('Exactly! The pattern keeps climbing by 2, so `−1 × −2 = 2`. A negative times a negative *has* to be positive — otherwise the pattern breaks. You just proved it yourself. 🧠', 'Tepat! Corak terus naik 2, jadi `−1 × −2 = 2`. Negatif darab negatif *mesti* positif — jika tidak, corak itu rosak. Kamu baru sahaja membuktikannya sendiri. 🧠') }], chips: [{ label: t('Does division work the same way?', 'Adakah bahagi juga sama?'), send: '__neg_div' }, { label: t('Quiz me', 'Uji saya'), send: '__quiz' }] }
    case 'neg_no':
      return { replies: [{ text: t('Look at the right-hand column: −6, −4, −2, 0… it goes up by 2 each line. What comes after 0?', 'Lihat lajur kanan: −6, −4, −2, 0… ia naik 2 setiap baris. Apa selepas 0?') }], chips: [{ label: '2', send: '__neg_ok' }], pending: 'neg' }
    case 'neg_div':
      return { replies: [{ text: t('Yes — division is just multiplication backwards. `−6 ÷ −2 = 3` because `3 × −2 = −6`. Same sign rules. ✅', 'Ya — bahagi ialah darab secara terbalik. `−6 ÷ −2 = 3` kerana `3 × −2 = −6`. Peraturan tanda yang sama. ✅') }] }

    /* misc */
    case 'hint':
      return { replies: [{ text: t('Hint: start by asking “what is being done to the unknown?” — then undo those steps in reverse order. Send me the question or snap it 📷 and we’ll go one step at a time.', 'Petunjuk: mulakan dengan bertanya “apa yang dibuat pada anu?” — kemudian songsangkan langkah-langkah itu secara terbalik. Hantar soalan atau tangkap gambar 📷 dan kita buat satu langkah demi satu.') }], chips: [{ label: t('📷 Snap the question', '📷 Tangkap gambar soalan'), send: '__photo__' }] }
    case 'showme':
      return { replies: [{ text: t('Okay! Snap or type the question and I’ll show the full working. I’ll ask one similar question after, just to make sure it stuck. 🙂', 'Okey! Tangkap gambar atau taip soalan dan saya akan tunjuk jalan kerja penuh. Saya akan tanya satu soalan serupa selepas itu, untuk pastikan ia melekat. 🙂') }], chips: [{ label: t('📷 Snap the question', '📷 Tangkap gambar soalan'), send: '__photo__' }] }
    case 'short':
      return { replies: [{ text: t('Here’s a calm 5-minute set: 3 questions you’re *likely* to get right, plus 1 stretch. Building confidence counts as learning too. 🌿', 'Ini set tenang 5 minit: 3 soalan yang kamu *mungkin* jawab betul, dan 1 cabaran. Membina keyakinan juga satu pembelajaran. 🌿') }], chips: [{ label: t('Start ▶', 'Mula ▶'), action: 'session' }] }
    case 'twoweek':
      return { replies: [{ text: t('Done — 10 sessions over 2 weeks, 12 minutes each, with weekends off. I’ll adjust it every day based on how you do. It’s on your Home screen now.', 'Siap — 10 sesi dalam 2 minggu, 12 minit setiap satu, cuti hujung minggu. Saya akan laraskan setiap hari berdasarkan prestasi kamu. Ia kini di skrin Utama.') }] }
    case 'idea':
      return { replies: [{ text: t('Big idea: a formula is a machine. `y = 5 − 2x` takes x and gives y. Changing the subject builds the **reverse machine** — give it y, get x. Every step just undoes one thing the original machine did.', 'Idea utama: rumus ialah mesin. `y = 5 − 2x` ambil x dan beri y. Menukar perkara rumus membina **mesin terbalik** — beri y, dapat x. Setiap langkah cuma menyongsangkan satu perkara yang mesin asal buat.') }], chips: [{ label: t('Show me the steps', 'Tunjuk langkah'), send: '__steps' }] }
    case 'steps':
      return { replies: [{ text: t('The recipe: ① find what’s done to the letter ② undo the *last* thing first ③ do the same to both sides ④ check by plugging a number in.', 'Resipinya: ① cari apa yang dibuat pada huruf ② songsangkan perkara *terakhir* dahulu ③ buat perkara sama pada kedua-dua belah ④ semak dengan memasukkan nombor.') }], chips: [{ label: t('Quiz me', 'Uji saya'), send: '__quiz' }] }
    case 'km_zn_ok':
      return { replies: [{ text: t('✓ Yes! `E°(Zn) = −0.76 V` is more negative, so Zn donates electrons (oxidised) → **Anode (−)**, and `E°_cell = +0.34 − (−0.76) = +1.10 V`.', '✓ Tepat! `E°(Zn) = −0.76 V` lebih negatif, maka Zn derma elektron (pengoksidaan) → **Anod (−)**, dan `E°_sel = +0.34 − (−0.76) = +1.10 V`.') }], chips: [{ label: t('Quiz me on Redox', 'Uji saya tentang Redoks'), send: '__quiz_km' }] }
    case 'km_zn_no':
      return { replies: [{ text: t('Compare the `E°` numbers: `−0.76 V` (Zn) is more negative than `+0.34 V` (Cu). More negative `E°` = releases electrons = Oxidation = **Anode**!', 'Bandingkan nilai `E°`: `−0.76 V` (Zn) lebih negatif daripada `+0.34 V` (Cu). `E°` lebih negatif = derma elektron = Pengoksidaan = **Anod**!') }], chips: [{ label: t('Got it — Zinc is anode!', 'Faham — Zink ialah anod!'), send: '__km_zn_ok' }] }
    case 'km_idea':
      return { replies: [{ text: t('Core Chemistry habit: connect **particles → moles / ions → macroscopic observation**. Write the balanced equation or half-equation first — 80% of SPM Chemistry marks unlock right from that line!', 'Tabiat utama Kimia: hubungkan **zarah → mol / ion → pemerhatian fizik**. Tulis persamaan kimia atau setengah persamaan dahulu — 80% markah SPM Kimia bermula dari baris itu!') }], chips: [{ label: t('3-step calculation recipe', 'Resipi 3 langkah pengiraan'), send: '__km_steps' }] }
    case 'km_steps':
      return { replies: [{ text: t('The 3-step Chemistry calculation recipe: ① convert given data to **moles (n)** ② compare **mole ratio** from the balanced equation ③ convert to target mass, gas volume or ΔH (with unit!).', 'Resipi 3 langkah pengiraan Kimia: ① tukar maklumat diberi kepada **mol (n)** ② bandingkan **nisbah mol** daripada persamaan seimbang ③ tukar kepada jisim, isi padu gas atau ΔH (berserta unit!).') }], chips: [{ label: t('Quiz me on Chemistry', 'Uji saya soalan Kimia'), send: '__quiz_km' }] }
    case 'wording':
      return { replies: [{ text: t('Exam wording decoder: “make x the subject” = “get x alone on one side”. “Express” = “write in terms of”. Send me any wording that confuses you!', 'Penyahkod ayat peperiksaan: “ungkapkan x sebagai perkara rumus” = “asingkan x di satu sebelah”. Hantar apa-apa ayat yang mengelirukan!') }] }
    default:
      return null
  }
}

export { quizReply }
