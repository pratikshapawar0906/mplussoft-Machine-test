
const CourseTable = ({
  courses,
  editCourse,
  deleteCourse,
}) => {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Course</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {courses.map((course) => (
          <tr key={course.id}>
            <td>{course.id}</td>

            <td>{course.title}</td>

            <td>{course.status}</td>

            <td>
              <button
                className="edit-btn"
                onClick={() => editCourse(course)}
              >
                Edit
              </button>
              
              <button
                className="delete-btn"
                onClick={() => deleteCourse(course.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CourseTable;