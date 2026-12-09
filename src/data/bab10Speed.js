import { L } from './dsl.js'

/* ================================================================
   CARBON SPEED QUIZ — KSSM KIMIA T5 · BAB 2 (DSKP 10.0): CARBON COMPOUNDS
   Built from compact fact tables so every item is one rapid-fire SPM recall check.
   Set ids carry the b10_ prefix because best scores are saved by set id.
   Item: { id, set, prompt, ask, choices: [{ key, label }], answer, why, fixed? }
   ================================================================ */

export const BAB10_SPEED_SETS = [
  { id: 'b10_mix', mix: true, label: L('Mixed', 'Campuran'), sub: L('A bit of everything', 'Sedikit semua') },
  { id: 'b10_series', label: L('Which series?', 'Siri homolog?'), sub: L('Alkane to ester at a glance', 'Kenal pasti siri homolog') },
  { id: 'b10_sat', label: L('Decolourises Br₂?', 'Nyahwarna Br₂?'), sub: L('Unsaturation test check', 'Ujian ketaktepuan C=C / C≡C') },
  { id: 'b10_reag', label: L('Catalyst & reagent', 'Mangkin & reagen'), sub: L('Conditions & colour changes', 'Syarat & perubahan warna') },
  { id: 'b10_ester', label: L('Esters & isomers', 'Ester & isomer'), sub: L('Ester names & isomer counts', 'Nama ester & bilangan isomer') },
]

const YES_NO = [
  { key: 'y', label: L('Yes', 'Ya') },
  { key: 'n', label: L('No', 'Tidak') },
]

/* --- 1. Which homologous series? (18 items) --- */
const SERIES_LABELS = {
  alkane: L('Alkane', 'Alkana'),
  alkene: L('Alkene', 'Alkena'),
  alkyne: L('Alkyne', 'Alkuna'),
  alcohol: L('Alcohol', 'Alkohol'),
  acid: L('Carboxylic acid', 'Asid karboksilik'),
  ester: L('Ester', 'Ester'),
}
const SERIES_WHY = {
  alkane: L('Fits CₙH₂ₙ₊₂ — saturated single C–C bonds only.', 'Mematuhi CₙH₂ₙ₊₂ — ikatan tunggal C–C tepu sahaja.'),
  alkene: L('Fits CₙH₂ₙ — contains a C=C double bond.', 'Mematuhi CₙH₂ₙ — mempunyai ikatan ganda dua C=C.'),
  alkyne: L('Fits CₙH₂ₙ₋₂ — contains a C≡C triple bond.', 'Mematuhi CₙH₂ₙ₋₂ — mempunyai ikatan ganda tiga C≡C.'),
  alcohol: L('Contains the hydroxyl functional group (–OH).', 'Mempunyai kumpulan berfungsi hidroksil (–OH).'),
  acid: L('Contains the carboxyl functional group (–COOH).', 'Mempunyai kumpulan berfungsi karboksil (–COOH).'),
  ester: L('Contains the carboxylate functional group (–COO–).', 'Mempunyai kumpulan berfungsi karboksilat (–COO–).'),
}
const SERIES_KEYS = Object.keys(SERIES_LABELS)
const SERIES_DATA = [
  ['CH₄', 'Methane', 'Metana', 'alkane'],
  ['C₃H₈', 'Propane', 'Propana', 'alkane'],
  ['C₆H₁₄', 'Hexane', 'Heksana', 'alkane'],
  ['C₂H₄', 'Ethene', 'Etena', 'alkene'],
  ['C₄H₈', 'But-1-ene', 'But-1-ena', 'alkene'],
  ['C₅H₁₀', 'Pent-2-ene', 'Pent-2-ena', 'alkene'],
  ['C₂H₂', 'Ethyne', 'Etuna', 'alkyne'],
  ['C₃H₄', 'Propyne', 'Propuna', 'alkyne'],
  ['C₄H₆', 'But-2-yne', 'But-2-una', 'alkyne'],
  ['CH₃OH', 'Methanol', 'Metanol', 'alcohol'],
  ['C₂H₅OH', 'Ethanol', 'Etanol', 'alcohol'],
  ['C₄H₉OH', 'Butan-2-ol', 'Butan-2-ol', 'alcohol'],
  ['HCOOH', 'Methanoic acid', 'Asid metanoik', 'acid'],
  ['CH₃COOH', 'Ethanoic acid', 'Asid etanoik', 'acid'],
  ['C₂H₅COOH', 'Propanoic acid', 'Asid propanoik', 'acid'],
  ['CH₃COOC₂H₅', 'Ethyl ethanoate', 'Etil etanoat', 'ester'],
  ['HCOOCH₃', 'Methyl methanoate', 'Metil metanoat', 'ester'],
  ['C₂H₅COOCH₃', 'Methyl propanoate', 'Metil propanoat', 'ester'],
]

/* --- 2. Decolourises brown bromine water at room conditions? (15 items) --- */
const BR_DATA = [
  ['Ethene, C₂H₄', 'Etena, C₂H₄', true, 'Unsaturated C=C double bond undergoes addition with Br₂.', 'Ikatan ganda dua C=C tak tepu menjalani penambahan dengan Br₂.'],
  ['Propene, C₃H₆', 'Propena, C₃H₆', true, 'Unsaturated alkene adds Br₂ to form 1,2-dibromopropane.', 'Alkena tak tepu menambah Br₂ membentuk 1,2-dibromopropana.'],
  ['But-2-ene, C₄H₈', 'But-2-ena, C₄H₈', true, 'Has a C=C double bond that decolourises Br₂ water.', 'Mempunyai ikatan ganda dua C=C yang menyahwarnakan air bromin.'],
  ['2-methylpropene, C₄H₈', '2-metilpropena, C₄H₈', true, 'Branched alkene still has a reactive C=C double bond.', 'Alkena bercabang tetap mempunyai ikatan ganda dua C=C reaktif.'],
  ['Hex-1-ene, C₆H₁₂', 'Heks-1-ena, C₆H₁₂', true, 'Unsaturated C=C double bond reacts immediately with Br₂(aq).', 'Ikatan ganda dua C=C bertindak balas serta-merta dengan Br₂(ak).'],
  ['Ethyne, C₂H₂', 'Etuna, C₂H₂', true, 'Unsaturated C≡C triple bond undergoes addition with Br₂.', 'Ikatan ganda tiga C≡C tak tepu menjalani penambahan dengan Br₂.'],
  ['Propyne, C₃H₄', 'Propuna, C₃H₄', true, 'Unsaturated alkyne decolourises bromine water.', 'Alkuna tak tepu menyahwarnakan air bromin.'],
  ['Methane, CH₄', 'Metana, CH₄', false, 'Saturated alkane — no reaction without UV sunlight.', 'Alkana tepu — tiada tindak balas tanpa cahaya UV.'],
  ['Propane, C₃H₈', 'Propana, C₃H₈', false, 'Saturated C–C single bonds only.', 'Hanya mempunyai ikatan tunggal C–C yang tepu.'],
  ['Butane, C₄H₁₀', 'Butana, C₄H₁₀', false, 'Saturated alkane does not decolourise bromine water.', 'Alkana tepu tidak menyahwarnakan air bromin.'],
  ['Hexane, C₆H₁₄', 'Heksana, C₆H₁₄', false, 'Saturated alkane — brown colour of Br₂ remains.', 'Alkana tepu — warna perang Br₂ kekal.'],
  ['2-methylpropane, C₄H₁₀', '2-metilpropana, C₄H₁₀', false, 'Branched alkane has single C–C bonds only.', 'Alkana bercabang hanya mempunyai ikatan tunggal C–C.'],
  ['Ethanol, C₂H₅OH', 'Etanol, C₂H₅OH', false, 'Alcohol has –OH, no C=C or C≡C multiple bond.', 'Alkohol mempunyai –OH, tiada ikatan C=C atau C≡C.'],
  ['Ethanoic acid, CH₃COOH', 'Asid etanoik, CH₃COOH', false, 'Carboxylic acid has no carbon–carbon multiple bond.', 'Asid karboksilik tiada ikatan ganda dua karbon–karbon.'],
  ['Ethyl ethanoate, CH₃COOC₂H₅', 'Etil etanoat, CH₃COOC₂H₅', false, 'Ester is saturated on its carbon chains.', 'Rantai karbon ester adalah tepu.'],
]

/* --- 3. Catalyst, reagent & observation (15 items) --- */
const REAG_DATA = [
  [
    ['Ethene + H₂ → Ethane', 'Etena + H₂ → Etana'],
    ['Catalyst & temperature?', 'Mangkin & suhu?'],
    ['Ni or Pt, 180 °C', 'Ni atau Pt, 180 °C'],
    [['H₃PO₄, 300 °C, 60 atm', 'H₃PO₄, 300 °C, 60 atm'], ['Al₂O₃ + SiO₂, 600 °C', 'Al₂O₃ + SiO₂, 600 °C'], ['Zymase, 30 °C', 'Zimase, 30 °C']],
    ['Hydrogenation of alkenes uses Ni (or Pt) at 180 °C.', 'Penghidrogenan alkena menggunakan Ni (atau Pt) pada 180 °C.'],
  ],
  [
    ['Ethene + H₂O(g) → Ethanol', 'Etena + H₂O(g) → Etanol'],
    ['Industrial catalyst & conditions?', 'Mangkin & keadaan industri?'],
    ['H₃PO₄, 300 °C, 60 atm', 'H₃PO₄, 300 °C, 60 atm'],
    [['Ni, 180 °C', 'Ni, 180 °C'], ['Concentrated H₂SO₄, 25 °C', 'H₂SO₄ pekat, 25 °C'], ['Zymase, 30 °C', 'Zimase, 30 °C']],
    ['Hydration of alkene uses H₃PO₄ catalyst at 300 °C and 60 atm.', 'Penghidratan alkena menggunakan mangkin H₃PO₄ pada 300 °C dan 60 atm.'],
  ],
  [
    ['Glucose → Ethanol + CO₂', 'Glukosa → Etanol + CO₂'],
    ['Biological catalyst & temperature?', 'Mangkin biologi & suhu?'],
    ['Zymase (yeast), 30 °C', 'Zimase (yis), 30 °C'],
    [['H₃PO₄, 300 °C', 'H₃PO₄, 300 °C'], ['Porcelain chips, 600 °C', 'Serpihan porselin, 600 °C'], ['Ni, 180 °C', 'Ni, 180 °C']],
    ['Yeast secretes zymase enzyme for anaerobic fermentation at ~30 °C.', 'Yis merembeskan enzim zimase bagi penapaian pada ~30 °C.'],
  ],
  [
    ['Ethanol → Ethene + H₂O', 'Etanol → Etena + H₂O'],
    ['Dehydrating catalyst in school lab?', 'Mangkin pendehidratan di makmal?'],
    ['Heated porcelain chips', 'Serpihan porselin panas'],
    [['Nickel powder', 'Serbuk nikel'], ['Yeast solution', 'Larutan yis'], ['Dilute HCl', 'HCl cair']],
    ['Hot porcelain chips (or Al₂O₃) dehydrate alcohol vapour into alkene.', 'Serpihan porselin panas (atau Al₂O₃) mendehidratkan wap alkohol kepada alkena.'],
  ],
  [
    ['Ethanoic acid + Ethanol → Ester + H₂O', 'Asid etanoik + Etanol → Ester + H₂O'],
    ['Catalyst needed?', 'Mangkin yang diperlukan?'],
    ['Concentrated H₂SO₄', 'H₂SO₄ pekat'],
    [['Dilute NaOH', 'NaOH cair'], ['Acidified KMnO₄', 'KMnO₄ berasid'], ['Nickel', 'Nikel']],
    ['Concentrated sulphuric acid catalyses esterification.', 'Asid sulfurik pekat memangkin tindak balas pengesteran.'],
  ],
  [
    ['Methane + Cl₂ → Chloromethane + HCl', 'Metana + Cl₂ → Klorometana + HCl'],
    ['Condition required?', 'Keadaan yang diperlukan?'],
    ['Sunlight / UV radiation', 'Cahaya matahari / sinaran UV'],
    [['Dark room at 0 °C', 'Bilik gelap pada 0 °C'], ['Zymase enzyme', 'Enzim zimase'], ['Dilute H₂SO₄', 'H₂SO₄ cair']],
    ['Alkane halogenation is a substitution reaction needing UV light.', 'Penghalogenan alkana ialah penukargantian yang memerlukan sinaran UV.'],
  ],
  [
    ['Long-chain alkane → Shorter alkane + Alkene', 'Alkana panjang → Alkana pendek + Alkena'],
    ['Industrial cracking catalyst?', 'Mangkin peretakan industri?'],
    ['Al₂O₃ and SiO₂ at 600 °C', 'Al₂O₃ dan SiO₂ pada 600 °C'],
    [['H₃PO₄ at 60 atm', 'H₃PO₄ pada 60 atm'], ['Zymase at 30 °C', 'Zimase pada 30 °C'], ['Fe powder at 200 atm', 'Serbuk Fe pada 200 atm']],
    ['Catalytic cracking uses heated Al₂O₃ + SiO₂ at ~600 °C.', 'Peretakan bermangkin menggunakan Al₂O₃ + SiO₂ pada ~600 °C.'],
  ],
  [
    ['Ethanol + acidified K₂Cr₂O₇ (heat)', 'Etanol + K₂Cr₂O₇ berasid (panaskan)'],
    ['Colour change observed?', 'Perubahan warna diperhatikan?'],
    ['Orange to green', 'Jingga kepada hijau'],
    [['Purple to colourless', 'Ungu kepada tak berwarna'], ['Brown to colourless', 'Perang kepada tak berwarna'], ['Green to orange', 'Hijau kepada jingga']],
    ['Orange dichromate(VI) ions are reduced to green Cr³⁺ ions.', 'Ion dikromat(VI) jingga diturunkan kepada ion Cr³⁺ hijau.'],
  ],
  [
    ['Propene + acidified KMnO₄', 'Propena + KMnO₄ berasid'],
    ['Colour change observed?', 'Perubahan warna diperhatikan?'],
    ['Purple to colourless', 'Ungu kepada tak berwarna'],
    [['Orange to green', 'Jingga kepada hijau'], ['Colourless to purple', 'Tak berwarna kepada ungu'], ['Blue to red', 'Biru kepada merah']],
    ['Alkenes decolourise purple acidified KMnO₄ to form a diol.', 'Alkena menyahwarnakan KMnO₄ berasid yang ungu membentuk diol.'],
  ],
  [
    ['Ethene + acidified KMnO₄ + H₂O', 'Etena + KMnO₄ berasid + H₂O'],
    ['Organic product formed?', 'Hasil organik yang terbentuk?'],
    ['Ethane-1,2-diol', 'Etana-1,2-diol'],
    [['Ethanoic acid', 'Asid etanoik'], ['Ethane', 'Etana'], ['Ethyl ethanoate', 'Etil etanoat']],
    ['Two –OH groups add across C=C to give ethane-1,2-diol.', 'Dua kumpulan –OH ditambah pada C=C menghasilkan etana-1,2-diol.'],
  ],
  [
    ['Propan-1-ol + acidified KMnO₄ (heat)', 'Propan-1-ol + KMnO₄ berasid (panaskan)'],
    ['Organic product formed?', 'Hasil organik yang terbentuk?'],
    ['Propanoic acid', 'Asid propanoik'],
    [['Propene', 'Propena'], ['Propane-1,2-diol', 'Propana-1,2-diol'], ['Propyl propanoate', 'Propil propanoat']],
    ['Oxidation converts a 3-carbon alcohol into a 3-carbon carboxylic acid.', 'Pengoksidaan menukarkan alkohol 3-karbon kepada asid karboksilik 3-karbon.'],
  ],
  [
    ['Ethene + Br₂(aq)', 'Etena + Br₂(ak)'],
    ['Addition product?', 'Hasil penambahan?'],
    ['1,2-dibromoethane', '1,2-dibromoetana'],
    [['Bromoethane', 'Bromoetana'], ['1,1-dibromoethene', '1,1-dibromoetena'], ['Ethane', 'Etana']],
    ['One Br attaches to C-1 and one to C-2: 1,2-dibromoethane.', 'Satu Br terikat pada C-1 dan satu pada C-2: 1,2-dibromoetana.'],
  ],
  [
    ['Ethanoic acid + CaCO₃', 'Asid etanoik + CaCO₃'],
    ['Gas released?', 'Gas yang terbebas?'],
    ['Carbon dioxide, CO₂', 'Karbon dioksida, CO₂'],
    [['Hydrogen, H₂', 'Hidrogen, H₂'], ['Oxygen, O₂', 'Oksigen, O₂'], ['Ethene, C₂H₄', 'Etena, C₂H₄']],
    ['Acid + metal carbonate always releases CO₂ gas.', 'Asid + logam karbonat sentiasa membebaskan gas CO₂.'],
  ],
  [
    ['Ethanoic acid + Mg ribbon', 'Asid etanoik + pita Mg'],
    ['Gas released?', 'Gas yang terbebas?'],
    ['Hydrogen, H₂', 'Hidrogen, H₂'],
    [['Carbon dioxide, CO₂', 'Karbon dioksida, CO₂'], ['Methane, CH₄', 'Metana, CH₄'], ['No gas (no reaction)', 'Tiada gas (tiada tindak balas)']],
    ['Acid + reactive metal releases H₂ gas ("pop" with lighted splinter).', 'Asid + logam reaktif membebaskan gas H₂.'],
  ],
  [
    ['n CH₂=CH₂ (high temp & pressure)', 'n CH₂=CH₂ (suhu & tekanan tinggi)'],
    ['Type of reaction?', 'Jenis tindak balas?'],
    ['Addition polymerisation', 'Pempolimeran penambahan'],
    [['Catalytic cracking', 'Peretakan bermangkin'], ['Esterification', 'Pengesteran'], ['Substitution', 'Penukargantian']],
    ['Ethene monomers join via addition polymerisation into polyethene.', 'Monomer etena bergabung melalui pempolimeran penambahan membentuk polietena.'],
  ],
]

/* --- 4. Ester names & structural isomer counts (16 items) --- */
const ESTER_ISO_DATA = [
  [
    ['Methanol + Ethanoic acid', 'Metanol + Asid etanoik'],
    ['Name the ester formed:', 'Namakan ester yang terbentuk:'],
    ['Methyl ethanoate', 'Metil etanoat'],
    [['Ethyl methanoate', 'Etil metanoat'], ['Methyl methanoate', 'Metil metanoat'], ['Ethyl ethanoate', 'Etil etanoat']],
    ['Methanol → methyl; ethanoic acid → ethanoate.', 'Metanol → metil; asid etanoik → etanoat.'],
  ],
  [
    ['Ethanol + Methanoic acid', 'Etanol + Asid metanoik'],
    ['Name the ester formed:', 'Namakan ester yang terbentuk:'],
    ['Ethyl methanoate', 'Etil metanoat'],
    [['Methyl ethanoate', 'Metil etanoat'], ['Ethyl ethanoate', 'Etil etanoat'], ['Methyl methanoate', 'Metil metanoat']],
    ['Ethanol → ethyl; methanoic acid → methanoate.', 'Etanol → etil; asid metanoik → metanoat.'],
  ],
  [
    ['Propan-1-ol + Ethanoic acid', 'Propan-1-ol + Asid etanoik'],
    ['Name the ester formed:', 'Namakan ester yang terbentuk:'],
    ['Propyl ethanoate', 'Propil etanoat'],
    [['Ethyl propanoate', 'Etil propanoat'], ['Propyl propanoate', 'Propil propanoat'], ['Methyl butanoate', 'Metil butanoat']],
    ['Propan-1-ol → propyl; ethanoic acid → ethanoate.', 'Propan-1-ol → propil; asid etanoik → etanoat.'],
  ],
  [
    ['Ethanol + Propanoic acid', 'Etanol + Asid propanoik'],
    ['Name the ester formed:', 'Namakan ester yang terbentuk:'],
    ['Ethyl propanoate', 'Etil propanoat'],
    [['Propyl ethanoate', 'Propil etanoat'], ['Ethyl ethanoate', 'Etil etanoat'], ['Propyl methanoate', 'Propil metanoat']],
    ['Ethanol → ethyl; propanoic acid → propanoate.', 'Etanol → etil; asid propanoik → propanoat.'],
  ],
  [
    ['Ethanol + Butanoic acid', 'Etanol + Asid butanoik'],
    ['Name the ester formed:', 'Namakan ester yang terbentuk:'],
    ['Ethyl butanoate', 'Etil butanoat'],
    [['Butyl ethanoate', 'Butil etanoat'], ['Ethyl propanoate', 'Etil propanoat'], ['Methyl butanoate', 'Metil butanoat']],
    ['Ethanol → ethyl; butanoic acid → butanoate (pineapple aroma).', 'Etanol → etil; asid butanoik → butanoat (aroma nanas).'],
  ],
  [
    ['Butan-1-ol + Ethanoic acid', 'Butan-1-ol + Asid etanoik'],
    ['Name the ester formed:', 'Namakan ester yang terbentuk:'],
    ['Butyl ethanoate', 'Butil etanoat'],
    [['Ethyl butanoate', 'Etil butanoat'], ['Butyl methanoate', 'Butil metanoat'], ['Propyl ethanoate', 'Propil etanoat']],
    ['Butan-1-ol → butyl; ethanoic acid → ethanoate.', 'Butan-1-ol → butil; asid etanoik → etanoat.'],
  ],
  [
    ['Pentan-1-ol + Ethanoic acid', 'Pentan-1-ol + Asid etanoik'],
    ['Name the ester formed:', 'Namakan ester yang terbentuk:'],
    ['Pentyl ethanoate', 'Pentil etanoat'],
    [['Ethyl pentanoate', 'Etil pentanoat'], ['Pentyl methanoate', 'Pentil metanoat'], ['Butyl pentanoate', 'Butil pentanoat']],
    ['Pentan-1-ol → pentyl; ethanoic acid → ethanoate (banana flavour).', 'Pentan-1-ol → pentil; asid etanoik → etanoat (perisa pisang).'],
  ],
  [
    ['HCOOC₃H₇', 'HCOOC₃H₇'],
    ['IUPAC name of this ester?', 'Nama IUPAC bagi ester ini?'],
    ['Propyl methanoate', 'Propil metanoat'],
    [['Methyl propanoate', 'Metil propanoat'], ['Propyl ethanoate', 'Propil etanoat'], ['Ethyl propanoate', 'Etil propanoat']],
    ['HCOO– is methanoate (1 C); –C₃H₇ is propyl (3 C).', 'HCOO– ialah metanoat (1 C); –C₃H₇ ialah propil (3 C).'],
  ],
  [
    ['Propane, C₃H₈', 'Propana, C₃H₈'],
    ['How many structural isomers?', 'Berapakah bilangan isomer struktur?'],
    ['None (no isomerism)', 'Tiada keisomeran'],
    [['2 isomers', '2 isomer'], ['3 isomers', '3 isomer'], ['4 isomers', '4 isomer']],
    ['Methane, ethane and propane have only one possible chain.', 'Metana, etana dan propana hanya mempunyai satu susunan rantai.'],
  ],
  [
    ['Butane, C₄H₁₀', 'Butana, C₄H₁₀'],
    ['How many structural isomers?', 'Berapakah bilangan isomer struktur?'],
    ['2 isomers', '2 isomer'],
    [['None (no isomerism)', 'Tiada keisomeran'], ['3 isomers', '3 isomer'], ['4 isomers', '4 isomer']],
    ['Butane and 2-methylpropane (2 isomers).', 'Butana dan 2-metilpropana (2 isomer).'],
  ],
  [
    ['Pentane, C₅H₁₂', 'Pentana, C₅H₁₂'],
    ['How many structural isomers?', 'Berapakah bilangan isomer struktur?'],
    ['3 isomers', '3 isomer'],
    [['2 isomers', '2 isomer'], ['4 isomers', '4 isomer'], ['5 isomers', '5 isomer']],
    ['Pentane, 2-methylbutane and 2,2-dimethylpropane (3 isomers).', 'Pentana, 2-metilbutana dan 2,2-dimetilpropana (3 isomer).'],
  ],
  [
    ['Propene, C₃H₆ (alkenes)', 'Propena, C₃H₆ (alkena)'],
    ['How many alkene isomers?', 'Berapakah bilangan isomer alkena?'],
    ['None (no alkene isomerism)', 'Tiada keisomeran alkena'],
    [['2 isomers', '2 isomer'], ['3 isomers', '3 isomer'], ['4 isomers', '4 isomer']],
    ['CH₂=CHCH₃ is identical whichever end C=C is placed on.', 'CH₂=CHCH₃ tetap sama walau di hujung mana C=C diletakkan.'],
  ],
  [
    ['Butene, C₄H₈ (alkenes)', 'Butena, C₄H₈ (alkena)'],
    ['How many alkene structural isomers?', 'Berapakah bilangan isomer struktur alkena?'],
    ['3 isomers', '3 isomer'],
    [['2 isomers', '2 isomer'], ['4 isomers', '4 isomer'], ['None', 'Tiada']],
    ['but-1-ene, but-2-ene and 2-methylpropene (3 isomers).', 'but-1-ena, but-2-ena dan 2-metilpropena (3 isomer).'],
  ],
  [
    ['Butyne, C₄H₆ (alkynes)', 'Butuna, C₄H₆ (alkuna)'],
    ['How many alkyne structural isomers?', 'Berapakah bilangan isomer struktur alkuna?'],
    ['2 isomers', '2 isomer'],
    [['3 isomers', '3 isomer'], ['4 isomers', '4 isomer'], ['None', 'Tiada']],
    ['but-1-yne and but-2-yne only (2-methylpropyne would give C five bonds!).', 'but-1-una dan but-2-una sahaja (2-metilpropuna menjadikan 5 ikatan pada C!).'],
  ],
  [
    ['Propanol, C₃H₇OH (alcohols)', 'Propanol, C₃H₇OH (alkohol)'],
    ['How many alcohol structural isomers?', 'Berapakah bilangan isomer struktur alkohol?'],
    ['2 isomers', '2 isomer'],
    [['None', 'Tiada'], ['3 isomers', '3 isomer'], ['4 isomers', '4 isomer']],
    ['propan-1-ol and propan-2-ol (2 isomers).', 'propan-1-ol dan propan-2-ol (2 isomer).'],
  ],
  [
    ['Butanol, C₄H₉OH (alcohols)', 'Butanol, C₄H₉OH (alkohol)'],
    ['How many alcohol structural isomers?', 'Berapakah bilangan isomer struktur alkohol?'],
    ['4 isomers', '4 isomer'],
    [['2 isomers', '2 isomer'], ['3 isomers', '3 isomer'], ['5 isomers', '5 isomer']],
    ['butan-1-ol, butan-2-ol, 2-methylpropan-1-ol and 2-methylpropan-2-ol.', 'butan-1-ol, butan-2-ol, 2-metilpropan-1-ol dan 2-metilpropan-2-ol.'],
  ],
]

export const BAB10_SPEED = [
  ...SERIES_DATA.map(([f, en, ms, key], i) => {
    const others = SERIES_KEYS.filter((k) => k !== key)
    const pick = [0, 2, 3].map((o) => others[(i + o) % others.length])
    return {
      id: 'b10s_ser_' + i,
      set: 'b10_series',
      prompt: L(`${en}, ${f}`, `${ms}, ${f}`),
      ask: L('Which homologous series?', 'Siri homolog yang mana?'),
      choices: [key, ...pick].map((k) => ({ key: k, label: SERIES_LABELS[k] })),
      answer: key,
      why: SERIES_WHY[key],
    }
  }),
  ...BR_DATA.map(([en, ms, yes, wen, wms], i) => ({
    id: 'b10s_br_' + i,
    set: 'b10_sat',
    prompt: L(en, ms),
    ask: L('Decolourises brown bromine water?', 'Menyahwarnakan air bromin perang?'),
    choices: YES_NO,
    answer: yes ? 'y' : 'n',
    why: L(wen, wms),
    fixed: true,
  })),
  ...REAG_DATA.map(([pr, ask, ans, wrongs, why], i) => ({
    id: 'b10s_rg_' + i,
    set: 'b10_reag',
    prompt: L(pr[0], pr[1]),
    ask: L(ask[0], ask[1]),
    choices: [
      { key: 'a', label: L(ans[0], ans[1]) },
      ...wrongs.map((w, k) => ({ key: 'bcd'[k], label: L(w[0], w[1]) })),
    ],
    answer: 'a',
    why: L(why[0], why[1]),
  })),
  ...ESTER_ISO_DATA.map(([pr, ask, ans, wrongs, why], i) => ({
    id: 'b10s_nm_' + i,
    set: 'b10_ester',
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
