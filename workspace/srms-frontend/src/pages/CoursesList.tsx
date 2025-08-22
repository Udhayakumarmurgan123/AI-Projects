export default function CoursesList() {
	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold">Courses</h2>
				<button className="px-3 py-2 rounded-md bg-blue-600 text-white text-sm">Add Course</button>
			</div>
			<div className="bg-white border rounded-lg p-4 text-sm text-gray-600">
				No courses yet.
			</div>
		</div>
	)
}