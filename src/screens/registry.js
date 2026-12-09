import { Splash, Welcome, RolePick, SignIn, LevelPick, YearPick, ClassFound, Prefs, WarmupIntro, Warmup, MapReveal } from './onboarding/Onboarding.jsx'
import { StudentTabs } from './student/StudentTabs.jsx'
import { Practice } from './student/Practice.jsx'
import { TutorFlow } from './student/TutorFlow.jsx'
import { Summary } from './student/Summary.jsx'
import { Subject } from './student/Subject.jsx'
import { Topic } from './student/Topic.jsx'
import { Lesson } from './student/Lesson.jsx'
import { TutorChat } from './student/TutorChat.jsx'
import { MistakeBook } from './student/MistakeBook.jsx'
import { Flashcards } from './student/Flashcards.jsx'
import { SpeedQuiz } from './student/SpeedQuiz.jsx'
import { TeacherTabs } from './teacher/TeacherTabs.jsx'
import { ClassDash, Insight, StudentDetail, Assign } from './teacher/Class.jsx'
import { SchoolHome } from './other/School.jsx'
import { ParentHome, ParentPreview } from './other/Parent.jsx'

export const REGISTRY = {
  Splash, Welcome, RolePick, SignIn, LevelPick, YearPick, ClassFound, Prefs, WarmupIntro, Warmup, MapReveal,
  StudentTabs, Practice, TutorFlow, Summary, Subject, Topic, Lesson, TutorChat, MistakeBook, ParentPreview, Flashcards, SpeedQuiz,
  TeacherTabs, ClassDash, Insight, StudentDetail, Assign,
  SchoolHome, ParentHome,
}
