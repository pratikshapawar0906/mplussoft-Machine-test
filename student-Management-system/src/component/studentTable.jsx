import React from 'react' 

const StudentTable=({
  students,
  editStudent,
  openDeleteModal,
  currentStudents

  
})=> {
   
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Address</th>
          <th>Class</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {students.map((stu) => (
          <tr key={stu.id}>
            <td>{stu.name}</td>

            <td>
              {typeof stu.address ===
              "object"
                ? stu.address.city
                : stu.address}
            </td>

            <td>{stu.class || "N/A"}</td>

            <td>
              <button
                onClick={() =>
                  editStudent(stu)
                }
              >
                Edit
              </button>

              <button
                onClick={() =>
                   openDeleteModal(stu.id)
                }
              >
                Delete
              </button>

              
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;