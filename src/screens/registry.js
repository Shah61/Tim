import { lazy } from 'react'
import { SubjectEntry } from './student/SubjectEntry.jsx'
import { Splash, Welcome, RolePick, SignIn, LevelPick, YearPick, ClassFound, Prefs, WarmupIntro, Warmup, MapReveal } from './onboarding/Onboarding.jsx'

// Each role downloads its screens when first opened.
function screen(load, name) {
  return lazy(async () => ({ default: (await load())[name] }))
}

export const REGISTRY = {
  Splash, Welcome, RolePick, SignIn, LevelPick, YearPick, ClassFound, Prefs, WarmupIntro, Warmup, MapReveal,
  StudentTabs: screen(() => import('./student/StudentTabs.jsx'), 'StudentTabs'),
  Practice: screen(() => import('./student/Practice.jsx'), 'Practice'),
  TutorFlow: screen(() => import('./student/TutorFlow.jsx'), 'TutorFlow'),
  Summary: screen(() => import('./student/Summary.jsx'), 'Summary'),
  Subject: SubjectEntry,
  YearOne: screen(() => import('./student/year-one/YearOne.jsx'), 'YearOne'),
  YearTwo: screen(() => import('./student/year-two/YearTwo.jsx'), 'YearTwo'),
  YearThree: screen(() => import('./student/year-three/YearThree.jsx'), 'YearThree'),
  YearFour: screen(() => import('./student/year-four/YearFour.jsx'), 'YearFour'),
  YearFive: screen(() => import('./student/year-five/YearFive.jsx'), 'YearFive'),
  YearSix: screen(() => import('./student/year-six/YearSix.jsx'), 'YearSix'),
  Topic: screen(() => import('./student/Topic.jsx'), 'Topic'),
  Lesson: screen(() => import('./student/Lesson.jsx'), 'Lesson'),
  TutorChat: screen(() => import('./student/TutorChat.jsx'), 'TutorChat'),
  MistakeBook: screen(() => import('./student/MistakeBook.jsx'), 'MistakeBook'),
  Flashcards: screen(() => import('./student/Flashcards.jsx'), 'Flashcards'),
  SpeedQuiz: screen(() => import('./student/SpeedQuiz.jsx'), 'SpeedQuiz'),
  Syllabus: screen(() => import('./student/Syllabus.jsx'), 'Syllabus'),
  SyllabusChapter: screen(() => import('./student/Syllabus.jsx'), 'SyllabusChapter'),
  TeacherTabs: screen(() => import('./teacher/TeacherTabs.jsx'), 'TeacherTabs'),
  ClassDash: screen(() => import('./teacher/Class.jsx'), 'ClassDash'),
  Insight: screen(() => import('./teacher/Class.jsx'), 'Insight'),
  StudentDetail: screen(() => import('./teacher/Class.jsx'), 'StudentDetail'),
  Assign: screen(() => import('./teacher/Class.jsx'), 'Assign'),
  SchoolHome: screen(() => import('./other/School.jsx'), 'SchoolHome'),
  ParentHome: screen(() => import('./other/Parent.jsx'), 'ParentHome'),
  ParentPreview: screen(() => import('./other/Parent.jsx'), 'ParentPreview'),
}
