import { NavLink, Outlet } from 'react-router-dom'
import { GraduationCap, BookOpen, UserRoundPlus } from 'lucide-react'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
	`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
		isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
	}`

export default function Layout() {
	return (
		<div className="min-h-screen grid grid-cols-[240px_1fr] grid-rows-[56px_1fr]">
			<header className="col-span-2 h-14 border-b bg-white flex items-center px-4 justify-between">
				<h1 className="text-lg font-semibold">Student Registration Management</h1>
			</header>
			<aside className="border-r bg-white p-3">
				<nav className="flex flex-col gap-1">
					<NavLink to="/students" className={navLinkClass}>
						<UserRoundPlus size={18} />
						Students
					</NavLink>
					<NavLink to="/courses" className={navLinkClass}>
						<BookOpen size={18} />
						Courses
					</NavLink>
					<NavLink to="/enrollments" className={navLinkClass}>
						<GraduationCap size={18} />
						Enrollments
					</NavLink>
				</nav>
			</aside>
			<main className="p-6">
				<Outlet />
			</main>
		</div>
	)
}