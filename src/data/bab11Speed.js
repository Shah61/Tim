import { L } from './dsl.js'

/* ================================================================
   THERMO SPEED QUIZ — KSSM KIMIA T5 · BAB 3 (DSKP 11.0): THERMOCHEMISTRY
   Built from compact fact tables so every item is one rapid-fire SPM recall check.
   Set ids carry the b11_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB11_SPEED_SETS = [
  { id: 'b11_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b11_exo', label: L('Exo or endo?', 'Ekso atau endo?'), sub: L('Releases or absorbs heat?', 'Bebas atau serap haba?') },
  { id: 'b11_type', label: L('Which ΔH?', 'Haba yang mana?'), sub: L('Classify the 4 heats of reaction', '4 jenis haba tindak balas') },
  { id: 'b11_fact', label: L('Values & apparatus', 'Nilai & radas'), sub: L('−57 kJ mol⁻¹, cups, cans & packs', '−57 kJ mol⁻¹, cawan, bekas & pek') },
  { id: 'b11_calc', label: L('Quick thermo math', 'Kira pantas haba'), sub: L('Q = mcθ, ΔH & fuel value', 'Q = mcθ, ΔH & nilai bahan api') },
]

/* --- 1. Exothermic or Endothermic? (18 items) --- */
const EXO_ENDO = [
  { key: 'exo', label: L('Exothermic (ΔH −)', 'Eksotermik (ΔH −)') },
  { key: 'endo', label: L('Endothermic (ΔH +)', 'Endotermik (ΔH +)') },
]
const EXO_DATA = [
  ['Combustion of ethanol in oxygen', 'Pembakaran etanol dalam oksigen', 'exo', 'All combustion reactions release heat to the surroundings.', 'Semua tindak balas pembakaran membebaskan haba.'],
  ['Neutralisation of HCl with NaOH', 'Peneutralan HCl dengan NaOH', 'exo', 'All acid–alkali neutralisations release heat (ΔH < 0).', 'Semua peneutralan asid–alkali membebaskan haba (ΔH < 0).'],
  ['Dissolving solid NaOH pellets in water', 'Melarutkan ketulan pepejal NaOH dalam air', 'exo', 'Strong alkali pellets release heat when dissolved.', 'Ketulan alkali kuat membebaskan haba apabila melarut.'],
  ['Dissolving anhydrous CaCl₂ in water', 'Melarutkan CaCl₂ kontang dalam air', 'exo', 'Used in instant hot packs — releases heat.', 'Digunakan dalam pek panas segera — membebaskan haba.'],
  ['Dissolving NH₄NO₃ crystals in water', 'Melarutkan hablur NH₄NO₃ dalam air', 'endo', 'Used in instant cold packs — absorbs heat.', 'Digunakan dalam pek sejuk segera — menyerap haba.'],
  ['Dissolving potassium nitrate, KNO₃, in water', 'Melarutkan kalium nitrat, KNO₃, dalam air', 'endo', 'KNO₃ absorbs heat when dissolving; temperature drops.', 'KNO₃ menyerap haba semasa melarut; suhu menurun.'],
  ['NaHCO₃ powder + dilute hydrochloric acid', 'Serbuk NaHCO₃ + asid hidroklorik cair', 'endo', 'Classic endothermic acid reaction — fizzes while cooling down!', 'Tindak balas endotermik klasik — membuak sambil menyejuk!'],
  ['Magnesium ribbon + dilute sulphuric acid', 'Pita magnesium + asid sulfurik cair', 'exo', 'Reactive metal + acid releases heat and H₂ gas.', 'Logam reaktif + asid membebaskan haba dan gas H₂.'],
  ['Zinc powder + copper(II) sulphate solution', 'Serbuk zink + larutan kuprum(II) sulfat', 'exo', 'Metal displacement releases heat (ΔH = −210 kJ mol⁻¹).', 'Penyesaran logam membebaskan haba (ΔH = −210 kJ mol⁻¹).'],
  ['Photosynthesis in green plant leaves', 'Fotosintesis pada daun tumbuhan hijau', 'endo', 'Chlorophyll absorbs light energy to synthesise glucose.', 'Klorofil menyerap tenaga cahaya bagi membentuk glukosa.'],
  ['Cellular respiration of glucose', 'Respirasi sel glukosa', 'exo', 'Releases energy from glucose to keep organisms warm.', 'Membebaskan tenaga daripada glukosa dalam sel hidup.'],
  ['Thermal decomposition of CaCO₃', 'Penguraian terma CaCO₃', 'endo', 'Requires continuous heating to break CaCO₃ into CaO + CO₂.', 'Memerlukan pemanasan berterusan untuk menguraikan CaCO₃.'],
  ['Rusting of iron in moist air', 'Pengaratan besi dalam udara lembap', 'exo', 'Oxidation of iron slowly releases heat.', 'Pengoksidaan besi membebaskan haba secara perlahan.'],
  ['Diluting concentrated H₂SO₄ in water', 'Mencairkan H₂SO₄ pekat dalam air', 'exo', 'Strongly exothermic hydration of H₂SO₄.', 'Penghidratan H₂SO₄ pekat sangat eksotermik.'],
  ['Melting of ice cubes into liquid water', 'Peleburan ketulan ais kepada air cecair', 'endo', 'Absorbs latent heat to overcome hydrogen bonds in ice.', 'Menyerap haba pendam untuk mengatasi ikatan dalam ais.'],
  ['Condensation of steam into liquid water', 'Kondensasi stim menjadi cecair air', 'exo', 'Gas → liquid forms intermolecular attractions, releasing heat.', 'Gas → cecair membentuk daya tarikan sambil membebaskan haba.'],
  ['Breaking covalent bonds in reactant molecules', 'Memutuskan ikatan kovalen dalam molekul bahan', 'endo', 'Breaking any chemical bond always absorbs energy.', 'Pemutusan sebarang ikatan kimia sentiasa menyerap tenaga.'],
  ['Forming new covalent bonds in products', 'Membentuk ikatan kovalen baharu dalam hasil', 'exo', 'Forming chemical bonds always releases energy.', 'Pembentukan ikatan kimia sentiasa membebaskan tenaga.'],
]

/* --- 2. Which type of Heat of Reaction? (15 items) --- */
const TYPE_CHOICES = [
  { key: 'ppt', label: L('Heat of precipitation', 'Haba pemendakan') },
  { key: 'disp', label: L('Heat of displacement', 'Haba penyesaran') },
  { key: 'neut', label: L('Heat of neutralisation', 'Haba peneutralan') },
  { key: 'comb', label: L('Heat of combustion', 'Haba pembakaran') },
]
const TYPE_DATA = [
  ['AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)', 'AgNO₃(ak) + NaCl(ak) → AgCl(p) + NaNO₃(ak)', 'ppt', 'Forms 1 mol of insoluble white AgCl precipitate.', 'Membentuk 1 mol mendakan putih AgCl tak terlarutkan.'],
  ['Pb(NO₃)₂(aq) + Na₂SO₄(aq) → PbSO₄(s) + 2NaNO₃(aq)', 'Pb(NO₃)₂(ak) + Na₂SO₄(ak) → PbSO₄(p) + 2NaNO₃(ak)', 'ppt', 'Forms 1 mol of insoluble PbSO₄ precipitate from its ions.', 'Membentuk 1 mol mendakan PbSO₄ daripada ion-ionnya.'],
  ['BaCl₂(aq) + K₂SO₄(aq) → BaSO₄(s) + 2KCl(aq)', 'BaCl₂(ak) + K₂SO₄(ak) → BaSO₄(p) + 2KCl(ak)', 'ppt', 'Ba²⁺ + SO₄²⁻ → BaSO₄(s) is double-decomposition precipitation.', 'Ba²⁺ + SO₄²⁻ → BaSO₄(p) ialah pemendakan penguraian ganda dua.'],
  ['CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2NaCl(aq)', 'CaCl₂(ak) + Na₂CO₃(ak) → CaCO₃(p) + 2NaCl(ak)', 'ppt', 'Forms 1 mol of white CaCO₃ precipitate (endothermic precipitation).', 'Membentuk 1 mol mendakan putih CaCO₃.'],
  ['Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)', 'Zn(p) + CuSO₄(ak) → ZnSO₄(ak) + Cu(p)', 'disp', 'More electropositive Zn displaces 1 mol Cu from CuSO₄(aq).', 'Zn yang lebih elektropositif menyesarkan 1 mol Cu.'],
  ['Mg(s) + FeSO₄(aq) → MgSO₄(aq) + Fe(s)', 'Mg(p) + FeSO₄(ak) → MgSO₄(ak) + Fe(p)', 'disp', 'Mg displaces 1 mol Fe from iron(II) sulphate solution.', 'Mg menyesarkan 1 mol Fe daripada larutan garamnya.'],
  ['Cu(s) + 2AgNO₃(aq) → Cu(NO₃)₂(aq) + 2Ag(s)', 'Cu(p) + 2AgNO₃(ak) → Cu(NO₃)₂(ak) + 2Ag(p)', 'disp', 'Copper displaces silver metal from silver nitrate solution.', 'Kuprum menyesarkan logam argentum daripada AgNO₃(ak).'],
  ['Fe(s) + CuCl₂(aq) → FeCl₂(aq) + Cu(s)', 'Fe(p) + CuCl₂(ak) → FeCl₂(ak) + Cu(p)', 'disp', 'Iron displaces 1 mol copper from copper(II) chloride.', 'Ferum menyesarkan 1 mol kuprum daripada CuCl₂(ak).'],
  ['HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)', 'HCl(ak) + NaOH(ak) → NaCl(ak) + H₂O(ce)', 'neut', 'Acid + alkali forming 1 mol of water (H₂O).', 'Asid + alkali menghasilkan 1 mol air (H₂O).'],
  ['CH₃COOH(aq) + KOH(aq) → CH₃COOK(aq) + H₂O(l)', 'CH₃COOH(ak) + KOH(ak) → CH₃COOK(ak) + H₂O(ce)', 'neut', 'Weak acid + strong alkali forming 1 mol of water.', 'Asid lemah + alkali kuat menghasilkan 1 mol air.'],
  ['HNO₃(aq) + NH₃(aq) → NH₄NO₃(aq)  [in water]', 'HNO₃(ak) + NH₃(ak) → NH₄NO₃(ak)  [dalam air]', 'neut', 'Strong acid + weak aqueous ammonia neutralisation (H⁺ + OH⁻ → H₂O).', 'Peneutralan asid kuat dengan larutan ammonia beralkali.'],
  ['½H₂SO₄(aq) + NaOH(aq) → ½Na₂SO₄(aq) + H₂O(l)', '½H₂SO₄(ak) + NaOH(ak) → ½Na₂SO₄(ak) + H₂O(ce)', 'neut', 'Written for exactly 1 mol of H₂O formed: heat of neutralisation.', 'Ditulis bagi pembentukan tepat 1 mol H₂O: haba peneutralan.'],
  ['CH₃OH(l) + 1½O₂(g) → CO₂(g) + 2H₂O(l)', 'CH₃OH(ce) + 1½O₂(g) → CO₂(g) + 2H₂O(ce)', 'comb', '1 mol of methanol completely burnt in excess oxygen.', '1 mol metanol terbakar lengkap dalam oksigen berlebihan.'],
  ['C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l)', 'C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(ce)', 'comb', '1 mol of propane completely burnt in excess oxygen.', '1 mol propana terbakar lengkap dalam oksigen berlebihan.'],
  ['C₂H₅OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(l)', 'C₂H₅OH(ce) + 3O₂(g) → 2CO₂(g) + 3H₂O(ce)', 'comb', '1 mol of ethanol completely burnt in excess oxygen.', '1 mol etanol terbakar lengkap dalam oksigen berlebihan.'],
]

/* --- 3. Values, apparatus & packs (15 items) --- */
const FACT_DATA = [
  [
    ['Strong acid + Strong alkali (e.g. HCl + NaOH)', 'Asid kuat + Alkali kuat (cth. HCl + NaOH)'],
    ['Theoretical heat of neutralisation?', 'Nilai teori haba peneutralan?'],
    ['−57 kJ mol⁻¹', '−57 kJ mol⁻¹'],
    [['−114 kJ mol⁻¹', '−114 kJ mol⁻¹'], ['+57 kJ mol⁻¹', '+57 kJ mol⁻¹'], ['−50 kJ mol⁻¹', '−50 kJ mol⁻¹']],
    ['H⁺(aq) + OH⁻(aq) → H₂O(l) always releases 57 kJ per mole of H₂O.', 'H⁺ + OH⁻ → H₂O sentiasa membebaskan 57 kJ bagi setiap mol air.'],
  ],
  [
    ['Diprotic H₂SO₄ + NaOH', 'H₂SO₄ dwibes + NaOH'],
    ['Heat of neutralisation (per 1 mol H₂O)?', 'Haba peneutralan (bagi setiap 1 mol H₂O)?'],
    ['−57 kJ mol⁻¹', '−57 kJ mol⁻¹'],
    [['−114 kJ mol⁻¹', '−114 kJ mol⁻¹'], ['−28.5 kJ mol⁻¹', '−28.5 kJ mol⁻¹'], ['+114 kJ mol⁻¹', '+114 kJ mol⁻¹']],
    ['114 kJ is for 2 mol H₂O, so per 1 mol H₂O it is still −57 kJ mol⁻¹!', '114 kJ ialah bagi 2 mol H₂O; bagi 1 mol H₂O ia tetap −57 kJ mol⁻¹!'],
  ],
  [
    ['Weak CH₃COOH + Strong NaOH', 'CH₃COOH lemah + NaOH kuat'],
    ['Approximate heat of neutralisation?', 'Anggaran haba peneutralan?'],
    ['−55 kJ mol⁻¹', '−55 kJ mol⁻¹'],
    [['−57 kJ mol⁻¹', '−57 kJ mol⁻¹'], ['−68 kJ mol⁻¹', '−68 kJ mol⁻¹'], ['+55 kJ mol⁻¹', '+55 kJ mol⁻¹']],
    ['Slightly less negative than −57 because heat is absorbed to ionise CH₃COOH.', 'Kurang sedikit daripada 57 kerana haba diserap untuk mengionkan CH₃COOH.'],
  ],
  [
    ['Polystyrene cup in aqueous calorimetry', 'Cawan polistirena dalam kalorimetri'],
    ['Main function?', 'Fungsi utama?'],
    ['Heat insulator (reduces heat loss)', 'Penebat haba (kurangkan kehilangan haba)'],
    [['Good heat conductor', 'Konduktor haba yang baik'], ['Catalyst for reaction', 'Mangkin tindak balas'], ['Absorbs extra oxygen', 'Menyerap oksigen tambahan']],
    ['Polystyrene insulates the mixture so heat stays in the solution.', 'Polistirena menebat campuran supaya haba kekal dalam larutan.'],
  ],
  [
    ['Copper can in heat of combustion', 'Bekas kuprum dalam haba pembakaran'],
    ['Why copper instead of polystyrene or glass?', 'Mengapa kuprum dipilih?'],
    ['Good heat conductor to heat water rapidly', 'Konduktor haba yang baik untuk memanaskan air'],
    [['Heat insulator', 'Penebat haba'], ['Transparent to read meniscus', 'Lutsinar untuk baca meniskus'], ['Prevents alcohol evaporation', 'Menghalang penyejatan alkohol']],
    ['Copper transfers heat efficiently from the external flame into the water.', 'Kuprum memindahkan haba dengan cekap daripada nyalaan ke dalam air.'],
  ],
  [
    ['Wire gauze in heat of combustion set-up', 'Kasa dawai dalam eksperimen haba pembakaran'],
    ['Should wire gauze be used under the copper can?', 'Perlukah kasa dawai diletakkan di bawah bekas kuprum?'],
    ['No — it would absorb heat from the flame', 'Tidak — ia akan menyerap sebahagian haba'],
    [['Yes — to insulate the water', 'Ya — untuk menebat air'], ['Yes — to double ΔH', 'Ya — untuk menggandakan ΔH'], ['Yes — to cool the flame', 'Ya — untuk menyejukkan nyalaan']],
    ['Omitting wire gauze lets the flame transfer heat directly to the copper can.', 'Tanpa kasa dawai, haba dipindahkan terus ke bekas kuprum.'],
  ],
  [
    ['Specific heat capacity of water, c', 'Muatan haba tentu air, c'],
    ['Standard value used in Q = mcθ?', 'Nilai piawai dalam Q = mcθ?'],
    ['4.2 J g⁻¹ °C⁻¹', '4.2 J g⁻¹ °C⁻¹'],
    [['1.0 J g⁻¹ °C⁻¹', '1.0 J g⁻¹ °C⁻¹'], ['24 J g⁻¹ °C⁻¹', '24 J g⁻¹ °C⁻¹'], ['57 J g⁻¹ °C⁻¹', '57 J g⁻¹ °C⁻¹']],
    ['c = 4.2 J g⁻¹ °C⁻¹ (gives Q in Joules when m is in grams).', 'c = 4.2 J g⁻¹ °C⁻¹ (memberi Q dalam Joule apabila m dalam gram).'],
  ],
  [
    ['Fuel value (Nilai bahan api)', 'Nilai bahan api'],
    ['Correct unit?', 'Unit yang betul?'],
    ['kJ g⁻¹', 'kJ g⁻¹'],
    [['kJ mol⁻¹', 'kJ mol⁻¹'], ['J cm⁻³', 'J cm⁻³'], ['g mol⁻¹', 'g mol⁻¹']],
    ['Fuel value is heat released per 1 gram of fuel (kJ g⁻¹).', 'Nilai bahan api ialah haba dibebaskan bagi 1 gram bahan api (kJ g⁻¹).'],
  ],
  [
    ['Heat of reaction, ΔH', 'Haba tindak balas, ΔH'],
    ['Correct unit?', 'Unit yang betul?'],
    ['kJ mol⁻¹', 'kJ mol⁻¹'],
    [['kJ g⁻¹', 'kJ g⁻¹'], ['J °C⁻¹', 'J °C⁻¹'], ['mol dm⁻³', 'mol dm⁻³']],
    ['ΔH is always expressed per mole (kJ mol⁻¹) with a + or − sign.', 'ΔH sentiasa dinyatakan per mol (kJ mol⁻¹) dengan tanda + atau −.'],
  ],
  [
    ['Instant cold pack for sports sprains', 'Pek sejuk segera bagi kecederaan sukan'],
    ['Main chemical inside?', 'Bahan kimia utama di dalamnya?'],
    ['Ammonium nitrate, NH₄NO₃', 'Ammonium nitrat, NH₄NO₃'],
    [['Anhydrous calcium chloride, CaCl₂', 'Kalsium klorida kontang, CaCl₂'], ['Calcium oxide, CaO', 'Kalsium oksida, CaO'], ['Sodium hydroxide, NaOH', 'Natrium hidroksida, NaOH']],
    ['NH₄NO₃ dissolves endothermically to chill injured joints.', 'NH₄NO₃ melarut secara endotermik untuk menyejukkan sendi terseliuh.'],
  ],
  [
    ['Disposable instant hot pack', 'Pek panas segera pakai buang'],
    ['Main salt dissolved in water?', 'Garam utama yang dilarutkan dalam air?'],
    ['Anhydrous CaCl₂ (or anhydrous MgSO₄)', 'CaCl₂ kontang (atau MgSO₄ kontang)'],
    [['Ammonium nitrate, NH₄NO₃', 'Ammonium nitrat, NH₄NO₃'], ['Potassium nitrate, KNO₃', 'Kalium nitrat, KNO₃'], ['Silver chloride, AgCl', 'Argentum klorida, AgCl']],
    ['Anhydrous CaCl₂ and MgSO₄ release heat when dissolved in water.', 'CaCl₂ dan MgSO₄ kontang membebaskan haba apabila dilarutkan.'],
  ],
  [
    ['Self-heating coffee can', 'Tin minuman pemanas kendiri'],
    ['Reactants in the sealed heating base?', 'Bahan dalam ruang pemanas bawah tin?'],
    ['Calcium oxide (CaO) + Water', 'Kalsium oksida (CaO) + Air'],
    [['NH₄NO₃ + Water', 'NH₄NO₃ + Air'], ['AgNO₃ + NaCl', 'AgNO₃ + NaCl'], ['NaHCO₃ + Citric acid', 'NaHCO₃ + Asid sitrik']],
    ['CaO + H₂O → Ca(OH)₂ releases intense heat without any flame.', 'CaO + H₂O → Ca(OH)₂ membebaskan haba tinggi tanpa nyalaan api.'],
  ],
  [
    ['Cleanest fuel with highest fuel value (143 kJ g⁻¹)', 'Bahan api terbersih bernilai bahan api tertinggi (143 kJ g⁻¹)'],
    ['Which fuel?', 'Bahan api manakah itu?'],
    ['Hydrogen gas, H₂', 'Gas hidrogen, H₂'],
    [['Coal', 'Arang batu'], ['Ethanol', 'Etanol'], ['Wood', 'Kayu']],
    ['Hydrogen releases 143 kJ g⁻¹ and forms pure water vapour only.', 'Hidrogen membebaskan 143 kJ g⁻¹ dan hanya membentuk wap air.'],
  ],
  [
    ['Exothermic energy level diagram', 'Gambar rajah aras tenaga eksotermik'],
    ['Position of products relative to reactants?', 'Kedudukan aras hasil berbanding bahan?'],
    ['Lower than reactants', 'Lebih rendah daripada bahan'],
    [['Higher than reactants', 'Lebih tinggi daripada bahan'], ['At the exact same level', 'Pada aras yang sama'], ['On the horizontal axis only', 'Pada paksi mengufuk sahaja']],
    ['Heat is released, so products end up with lower total energy.', 'Haba dibebaskan, maka jumlah tenaga hasil menjadi lebih rendah.'],
  ],
  [
    ['Mg vs Zn vs Fe displacing Cu from CuSO₄', 'Mg lwn Zn lwn Fe menyesarkan Cu daripada CuSO₄'],
    ['Which metal gives the most negative ΔH?', 'Logam manakah memberi nilai ΔH paling negatif?'],
    ['Magnesium, Mg', 'Magnesium, Mg'],
    [['Zinc, Zn', 'Zink, Zn'], ['Iron, Fe', 'Ferum, Fe'], ['All three give the same ΔH', 'Ketiga-tiganya memberi ΔH sama']],
    ['Mg is furthest above Cu in the electrochemical series.', 'Mg berada paling jauh di atas Cu dalam siri elektrokimia.'],
  ],
]

/* --- 4. Quick thermo math (15 items) --- */
const CALC_DATA = [
  [
    ['50 cm³ AgNO₃ + 50 cm³ NaCl mixed in a cup', '50 cm³ AgNO₃ + 50 cm³ NaCl dicampurkan'],
    ['Mass m used in Q = mcθ?', 'Jisim m yang digunakan dalam Q = mcθ?'],
    ['100 g', '100 g'],
    [['50 g', '50 g'], ['25 g', '25 g'], ['420 g', '420 g']],
    ['Total volume = 50 + 50 = 100 cm³ → 100 g (at 1.0 g cm⁻³).', 'Jumlah isi padu = 50 + 50 = 100 cm³ → 100 g.'],
  ],
  [
    ['4.0 g excess Zn added to 50 cm³ CuSO₄(aq)', '4.0 g Zn berlebihan ditambah kepada 50 cm³ CuSO₄(ak)'],
    ['Mass m used in Q = mcθ?', 'Jisim m yang digunakan dalam Q = mcθ?'],
    ['50 g', '50 g'],
    [['54 g', '54 g'], ['4 g', '4 g'], ['200 g', '200 g']],
    ['Use mass of aqueous solution ONLY (50 g) — never add solid metal!', 'Guna jisim larutan akueus SAHAJA (50 g) — abaikan pepejal logam!'],
  ],
  [
    ['0.80 g methanol burnt below 250 cm³ of water', '0.80 g metanol dibakar di bawah 250 cm³ air'],
    ['Mass m used in Q = mcθ?', 'Jisim m yang digunakan dalam Q = mcθ?'],
    ['250 g', '250 g'],
    [['0.80 g', '0.80 g'], ['250.8 g', '250.8 g'], ['32 g', '32 g']],
    ['The water in the copper can absorbs the heat, so m = 250 g.', 'Air di dalam bekas kuprum menyerap haba, maka m = 250 g.'],
  ],
  [
    ['100 g of solution rises by 10.0 °C (c = 4.2)', '100 g larutan naik suhu sebanyak 10.0 °C (c = 4.2)'],
    ['Heat change Q in kJ?', 'Perubahan haba Q dalam kJ?'],
    ['4.2 kJ', '4.2 kJ'],
    [['4200 kJ', '4200 kJ'], ['42 kJ', '42 kJ'], ['0.42 kJ', '0.42 kJ']],
    ['Q = 100 × 4.2 × 10 = 4200 J = 4.2 kJ.', 'Q = 100 × 4.2 × 10 = 4200 J = 4.2 kJ.'],
  ],
  [
    ['0.02 mol precipitate releases 1.0 kJ of heat', '0.02 mol mendakan membebaskan 1.0 kJ haba'],
    ['What is ΔH?', 'Berapakah nilai ΔH?'],
    ['−50 kJ mol⁻¹', '−50 kJ mol⁻¹'],
    [['+50 kJ mol⁻¹', '+50 kJ mol⁻¹'], ['−0.02 kJ mol⁻¹', '−0.02 kJ mol⁻¹'], ['−20 kJ mol⁻¹', '−20 kJ mol⁻¹']],
    ['ΔH = −1.0 ÷ 0.02 = −50 kJ mol⁻¹ (minus sign for heat released!).', 'ΔH = −1.0 ÷ 0.02 = −50 kJ mol⁻¹ (tanda negatif kerana bebas haba!).'],
  ],
  [
    ['0.10 mol HCl neutralises 0.10 mol NaOH (ΔH = −57 kJ mol⁻¹)', '0.10 mol HCl meneutralkan 0.10 mol NaOH (ΔH = −57 kJ mol⁻¹)'],
    ['Heat energy Q released?', 'Tenaga haba Q yang dibebaskan?'],
    ['5.7 kJ', '5.7 kJ'],
    [['57 kJ', '57 kJ'], ['0.57 kJ', '0.57 kJ'], ['570 kJ', '570 kJ']],
    ['0.10 mol H₂O formed × 57 kJ mol⁻¹ = 5.7 kJ.', '0.10 mol H₂O terbentuk × 57 kJ mol⁻¹ = 5.7 kJ.'],
  ],
  [
    ['H₂: ΔH(combustion) = −286 kJ mol⁻¹, Molar mass = 2 g mol⁻¹', 'H₂: ΔH(pembakaran) = −286 kJ mol⁻¹, Jisim molar = 2 g mol⁻¹'],
    ['Fuel value of H₂?', 'Nilai bahan api bagi H₂?'],
    ['143 kJ g⁻¹', '143 kJ g⁻¹'],
    [['286 kJ g⁻¹', '286 kJ g⁻¹'], ['572 kJ g⁻¹', '572 kJ g⁻¹'], ['71.5 kJ g⁻¹', '71.5 kJ g⁻¹']],
    ['Fuel value = 286 ÷ 2 = 143 kJ g⁻¹.', 'Nilai bahan api = 286 ÷ 2 = 143 kJ g⁻¹.'],
  ],
  [
    ['Ethanol: ΔH = −1380 kJ mol⁻¹, Molar mass = 46 g mol⁻¹', 'Etanol: ΔH = −1380 kJ mol⁻¹, Jisim molar = 46 g mol⁻¹'],
    ['Fuel value of ethanol?', 'Nilai bahan api etanol?'],
    ['30 kJ g⁻¹', '30 kJ g⁻¹'],
    [['46 kJ g⁻¹', '46 kJ g⁻¹'], ['60 kJ g⁻¹', '60 kJ g⁻¹'], ['1380 kJ g⁻¹', '1380 kJ g⁻¹']],
    ['Fuel value = 1380 ÷ 46 = 30 kJ g⁻¹.', 'Nilai bahan api = 1380 ÷ 46 = 30 kJ g⁻¹.'],
  ],
  [
    ['Carbon (coal): ΔH = −396 kJ mol⁻¹, Ar(C) = 12', 'Karbon: ΔH = −396 kJ mol⁻¹, JAR(C) = 12'],
    ['Fuel value of pure carbon?', 'Nilai bahan api karbon tulen?'],
    ['33 kJ g⁻¹', '33 kJ g⁻¹'],
    [['396 kJ g⁻¹', '396 kJ g⁻¹'], ['12 kJ g⁻¹', '12 kJ g⁻¹'], ['66 kJ g⁻¹', '66 kJ g⁻¹']],
    ['Fuel value = 396 ÷ 12 = 33 kJ g⁻¹.', 'Nilai bahan api = 396 ÷ 12 = 33 kJ g⁻¹.'],
  ],
  [
    ['Fuel X has fuel value 45 kJ g⁻¹. 2.0 g is burnt.', 'Bahan api X bernilai bahan api 45 kJ g⁻¹. 2.0 g dibakar.'],
    ['Heat energy released?', 'Tenaga haba yang dibebaskan?'],
    ['90 kJ', '90 kJ'],
    [['22.5 kJ', '22.5 kJ'], ['45 kJ', '45 kJ'], ['180 kJ', '180 kJ']],
    ['Heat released = 2.0 g × 45 kJ g⁻¹ = 90 kJ.', 'Haba dibebaskan = 2.0 g × 45 kJ g⁻¹ = 90 kJ.'],
  ],
  [
    ['150 kJ of heat is needed from a fuel (fuel value = 30 kJ g⁻¹)', '150 kJ haba diperlukan daripada bahan api (30 kJ g⁻¹)'],
    ['Mass of fuel required?', 'Jisim bahan api yang diperlukan?'],
    ['5.0 g', '5.0 g'],
    [['4500 g', '4500 g'], ['0.2 g', '0.2 g'], ['15 g', '15 g']],
    ['Mass = 150 kJ ÷ 30 kJ g⁻¹ = 5.0 g.', 'Jisim = 150 kJ ÷ 30 kJ g⁻¹ = 5.0 g.'],
  ],
  [
    ['50 cm³ 1 M HCl + 50 cm³ 1 M NaOH → θ = 6.5 °C', '50 cm³ HCl 1 M + 50 cm³ NaOH 1 M → θ = 6.5 °C'],
    ['Temp. rise for 100 cm³ 1 M HCl + 100 cm³ 1 M NaOH?', 'Kenaikan suhu bagi 100 cm³ HCl 1 M + 100 cm³ NaOH 1 M?'],
    ['6.5 °C', '6.5 °C'],
    [['13.0 °C', '13.0 °C'], ['3.25 °C', '3.25 °C'], ['26.0 °C', '26.0 °C']],
    ['Both heat Q and mass m double, so θ stays 6.5 °C!', 'Kedua-dua haba Q dan jisim m berganda dua, maka θ kekal 6.5 °C!'],
  ],
  [
    ['50 cm³ 1 M HCl + 50 cm³ 1 M NaOH → θ = 6.5 °C', '50 cm³ HCl 1 M + 50 cm³ NaOH 1 M → θ = 6.5 °C'],
    ['Temp. rise for 50 cm³ 2 M HCl + 50 cm³ 2 M NaOH?', 'Kenaikan suhu bagi 50 cm³ HCl 2 M + 50 cm³ NaOH 2 M?'],
    ['13.0 °C', '13.0 °C'],
    [['6.5 °C', '6.5 °C'], ['3.25 °C', '3.25 °C'], ['26.0 °C', '26.0 °C']],
    ['Moles (and Q) double while total volume stays 100 cm³, so θ doubles to 13.0 °C!', 'Mol (dan Q) berganda dua pada isi padu sama 100 cm³, maka θ menjadi 13.0 °C!'],
  ],
  [
    ['2H₂ + O₂ → 2H₂O, ΔH = −572 kJ', '2H₂ + O₂ → 2H₂O, ΔH = −572 kJ'],
    ['Heat of combustion per 1 mol of H₂?', 'Haba pembakaran bagi 1 mol H₂?'],
    ['−286 kJ mol⁻¹', '−286 kJ mol⁻¹'],
    [['−572 kJ mol⁻¹', '−572 kJ mol⁻¹'], ['−143 kJ mol⁻¹', '−143 kJ mol⁻¹'], ['+286 kJ mol⁻¹', '+286 kJ mol⁻¹']],
    ['−572 kJ is for 2 mol H₂, so 1 mol H₂ is −572 ÷ 2 = −286 kJ mol⁻¹.', '−572 kJ ialah bagi 2 mol H₂, maka 1 mol H₂ ialah −286 kJ mol⁻¹.'],
  ],
  [
    ['Solution cools from 29.0 °C down to 23.0 °C (n = 0.05 mol, Q = 1.26 kJ)', 'Larutan menyejuk 29.0 °C ke 23.0 °C (n = 0.05 mol, Q = 1.26 kJ)'],
    ['Value and sign of ΔH?', 'Nilai dan tanda bagi ΔH?'],
    ['+25.2 kJ mol⁻¹', '+25.2 kJ mol⁻¹'],
    [['−25.2 kJ mol⁻¹', '−25.2 kJ mol⁻¹'], ['+1.26 kJ mol⁻¹', '+1.26 kJ mol⁻¹'], ['−1.26 kJ mol⁻¹', '−1.26 kJ mol⁻¹']],
    ['Temperature dropped → endothermic (+) → +1.26 ÷ 0.05 = +25.2 kJ mol⁻¹.', 'Suhu turun → endotermik (+) → +1.26 ÷ 0.05 = +25.2 kJ mol⁻¹.'],
  ],
]

export const BAB11_SPEED = [
  ...EXO_DATA.map(([en, ms, key, wen, wms], i) => ({
    id: 'b11s_ex_' + i,
    set: 'b11_exo',
    prompt: L(en, ms),
    ask: L('Exothermic or endothermic?', 'Eksotermik atau endotermik?'),
    choices: EXO_ENDO,
    answer: key,
    why: L(wen, wms),
    fixed: true,
  })),
  ...TYPE_DATA.map(([en, ms, key, wen, wms], i) => ({
    id: 'b11s_ty_' + i,
    set: 'b11_type',
    prompt: L(en, ms),
    ask: L('Which heat of reaction?', 'Jenis haba tindak balas yang mana?'),
    choices: TYPE_CHOICES,
    answer: key,
    why: L(wen, wms),
    fixed: true,
  })),
  ...FACT_DATA.map(([pr, ask, ans, wrongs, why], i) => ({
    id: 'b11s_fc_' + i,
    set: 'b11_fact',
    prompt: L(pr[0], pr[1]),
    ask: L(ask[0], ask[1]),
    choices: [
      { key: 'a', label: L(ans[0], ans[1]) },
      ...wrongs.map((w, k) => ({ key: 'bcd'[k], label: L(w[0], w[1]) })),
    ],
    answer: 'a',
    why: L(why[0], why[1]),
  })),
  ...CALC_DATA.map(([pr, ask, ans, wrongs, why], i) => ({
    id: 'b11s_cl_' + i,
    set: 'b11_calc',
    prompt: L(pr[0], pr[1]),
    ask: L(ask[0], ask[1]),
    choices: [
      { key: 'a', label: L(ans[0], ans[1]) },
      ...wrongs.map((w, k) => ({ key: 'bcd'[k], label: L(w[0], w[1]) })),
    ],
    answer: 'a',
    why: L(why[0], why[1]),
  })),
]
