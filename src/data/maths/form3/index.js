import { L } from '../../dsl.js'
import { INDEX_DRILL_LEVELS, INDEX_DRILL_QUESTIONS } from './indexDrills.js'
import { yearOf } from '../syllabus.js'
import { MT3C1_QUESTIONS, MT3C1_SETS, MT3C1_PRACTICE_QIDS } from './indices.js'
import { MT3C2_QUESTIONS, MT3C2_SETS, MT3C2_PRACTICE_QIDS } from './standard.js'
import { MT3C3_QUESTIONS, MT3C3_SETS, MT3C3_PRACTICE_QIDS } from './consumer.js'
import { MT3C4_QUESTIONS, MT3C4_SETS, MT3C4_PRACTICE_QIDS } from './scale.js'
import { MT3C5_QUESTIONS, MT3C5_SETS, MT3C5_PRACTICE_QIDS } from './trig.js'
import {
  MT3C1_FLASHCARDS, MT3C1_DECKS, indicesSpeed,
  MT3C2_FLASHCARDS, MT3C2_DECKS, standardSpeed,
  MT3C3_FLASHCARDS, MT3C3_DECKS, consumerSpeed,
  MT3C4_FLASHCARDS, MT3C4_DECKS, scaleSpeed,
  MT3C5_FLASHCARDS, MT3C5_DECKS, trigSpeed,
} from './review.js'
import { MT3C6_QUESTIONS, MT3C6_SETS, MT3C6_PRACTICE_QIDS } from './circles.js'
import { MT3C7_QUESTIONS, MT3C7_SETS, MT3C7_PRACTICE_QIDS } from './projections.js'
import { MT3C8_QUESTIONS, MT3C8_SETS, MT3C8_PRACTICE_QIDS } from './loci.js'
import { MT3C9_QUESTIONS, MT3C9_SETS, MT3C9_PRACTICE_QIDS } from './lines.js'
import {
  MT3C6_FLASHCARDS, MT3C6_DECKS, circleSpeed,
  MT3C7_FLASHCARDS, MT3C7_DECKS, planSpeed,
  MT3C8_FLASHCARDS, MT3C8_DECKS, locusSpeed,
  MT3C9_FLASHCARDS, MT3C9_DECKS, lineSpeed,
} from './geometryReview.js'

export const FORM3_QUESTIONS = {
  ...INDEX_DRILL_QUESTIONS,
  ...MT3C1_QUESTIONS, ...MT3C2_QUESTIONS, ...MT3C3_QUESTIONS, ...MT3C4_QUESTIONS, ...MT3C5_QUESTIONS,
  ...MT3C6_QUESTIONS, ...MT3C7_QUESTIONS, ...MT3C8_QUESTIONS, ...MT3C9_QUESTIONS,
}

const practice = (objectiveSets,practiceQids,cards,decks,speed,descriptions) => ({
  objectiveSets, practiceQids, qs:[...objectiveSets[0].qids,...practiceQids],
  flashcards:{cards,decks,start:'all'},speed,descriptions,
})
const modes = [
  practice(MT3C1_SETS,MT3C1_PRACTICE_QIDS,MT3C1_FLASHCARDS,MT3C1_DECKS,indicesSpeed,[
    L('Work with signed bases, mixed numbers, decimals and algebraic factors.', 'Gunakan asas bertanda, nombor bercampur, perpuluhan dan faktor algebra.'),
    L('Simplify algebraic fractions, combine index laws and solve equations.', 'Permudahkan pecahan algebra, gabungkan hukum indeks dan selesaikan persamaan.'),
  ]),
  practice(MT3C2_SETS,MT3C2_PRACTICE_QIDS,MT3C2_FLASHCARDS,MT3C2_DECKS,standardSpeed,[
    L('Count significant digits and round measurements to the required precision.', 'Kira angka bererti dan bundarkan ukuran kepada ketepatan yang diminta.'),
    L('Convert numbers and calculate with powers of ten.', 'Tukar bentuk nombor dan hitung menggunakan kuasa sepuluh.'),
  ]),
  practice(MT3C3_SETS,MT3C3_PRACTICE_QIDS,MT3C3_FLASHCARDS,MT3C3_DECKS,consumerSpeed,[
    L('Compare simple and compound interest and calculate investment returns.', 'Bandingkan faedah mudah dan kompaun serta hitung pulangan pelaburan.'),
    L('Calculate instalments, finance charges, repayments and outstanding balances.', 'Hitung ansuran, caj kewangan, bayaran balik dan baki hutang.'),
  ]),
  practice(MT3C4_SETS,MT3C4_PRACTICE_QIDS,MT3C4_FLASHCARDS,MT3C4_DECKS,scaleSpeed,[
    L('Interpret scales 1 : n, convert between drawings, grids, plans and actual measurements.', 'Tafsir skala 1 : n, tukar antara lukisan, grid, pelan dan ukuran sebenar.'),
  ]),
  practice(MT3C5_SETS,MT3C5_PRACTICE_QIDS,MT3C5_FLASHCARDS,MT3C5_DECKS,trigSpeed,[
    L('Find sine, cosine and tangent of acute angles, use special angles and solve triangle problems.', 'Cari sinus, kosinus dan tangen sudut tirus, guna sudut khas dan selesaikan masalah segi tiga.'),
  ]),
  practice(MT3C6_SETS,MT3C6_PRACTICE_QIDS,MT3C6_FLASHCARDS,MT3C6_DECKS,circleSpeed,[
    L('Trace shared arcs, compare angles and use the diameter.', 'Jejak lengkok sepunya, bandingkan sudut dan gunakan diameter.'),
    L('Relate opposite and exterior angles in cyclic quadrilaterals.', 'Hubungkan sudut bertentangan dan sudut peluaran sisi empat kitaran.'),
    L('Use equal tangents and construct right triangles at contact points.', 'Gunakan tangen sama panjang dan bina segi tiga bersudut tegak di titik sentuhan.'),
    L('Combine tangent, chord and angle properties.', 'Gabungkan sifat tangen, perentas dan sudut.'),
  ]),
  practice(MT3C7_SETS,MT3C7_PRACTICE_QIDS,MT3C7_FLASHCARDS,MT3C7_DECKS,planSpeed,[
    L('Project a solid onto a plane and identify the dimensions that remain.', 'Unjurkan pepejal pada satah dan kenal pasti dimensi yang kekal.'),
    L('Construct top, front and right views from stacks of cubes.', 'Bina pandangan atas, depan dan kanan daripada susunan kubus.'),
  ]),
  practice(MT3C8_SETS,MT3C8_PRACTICE_QIDS,MT3C8_FLASHCARDS,MT3C8_DECKS,locusSpeed,[
    L('Trace paths defined by distances from points and lines.', 'Jejak lintasan berdasarkan jarak dari titik dan garis.'),
    L('Construct angle bisectors and find intersections of two loci.', 'Bina pembahagi dua sama sudut dan cari persilangan dua lokus.'),
  ]),
  practice(MT3C9_SETS,MT3C9_PRACTICE_QIDS,MT3C9_FLASHCARDS,MT3C9_DECKS,lineSpeed,[
    L('Find equations, gradients, intercepts, parallel lines and intersections.', 'Cari persamaan, kecerunan, pintasan, garis selari dan titik persilangan.'),
  ]),
]

export const FORM3_TOPICS = yearOf('secondary',3).chapters.map(({id,n,name,sks},i)=>{
  const skill = 'mt.F3.'+n
  const topic = {id,ch:n,name,form:3,skill,mastery:0,status:i===0?'current':'available'}
  if (!modes[i]) return {...topic,bankOnly:true}
  const {descriptions,...content} = modes[i]
  return {
    ...topic, ...content,
    ...(n === 1 && { drillLevels: INDEX_DRILL_LEVELS }),
    sps: sks.map((sk,j)=>({...sk,skill,desc:descriptions[j]})),
  }
})
export const form3Practice = id => FORM3_TOPICS.find(x=>x.id===id && x.objectiveSets)
