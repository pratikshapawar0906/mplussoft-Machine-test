const CourseForm = ({
  formData,
  handleChange,
  handleSubmit,
  editId,
}) => {
  return (

    <div className="course-form">
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Course Name"
        value={formData.title}
        onChange={handleChange}
      />

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option value="">
          Select Status
        </option>

        <option value="Completed">
          Completed
        </option>

        <option value="Pending">
          Pending
        </option>
      </select>

      <button type="submit">
        {editId
          ? "Update Course"
          : "Add Course"}
      </button>
    </form>

    </div>
  );
};

export default CourseForm;