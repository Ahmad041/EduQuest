import Auth from './Auth'
import CourseController from './CourseController'
import QuizController from './QuizController'
import Settings from './Settings'
const Controllers = {
    Auth: Object.assign(Auth, Auth),
CourseController: Object.assign(CourseController, CourseController),
QuizController: Object.assign(QuizController, QuizController),
Settings: Object.assign(Settings, Settings),
}

export default Controllers