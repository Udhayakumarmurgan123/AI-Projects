import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import StudentsList from './pages/StudentsList'
import CoursesList from './pages/CoursesList'
import Enrollments from './pages/Enrollments'

function App() {
	return (
		<Routes>
			<Route path="/" element={<Layout />}>
				<Route index element={<Navigate to="/students" replace />} />
				<Route path="students" element={<StudentsList />} />
				<Route path="courses" element={<CoursesList />} />
				<Route path="enrollments" element={<Enrollments />} />
				<Route path="*" element={<Navigate to="/students" replace />} />
			</Route>
		</Routes>
	)
}

export default App
