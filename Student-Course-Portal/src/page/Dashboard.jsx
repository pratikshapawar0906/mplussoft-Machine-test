import { useEffect, useState } from "react";
import CourseForm from "../Component/CourseForm";
import CourseTable from "../Component/CourseTable";
import SearchFilter from "../Component/SearchFilter";

const Dashboard = () => {
  const [courses, setCourses] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [statusFilter,
    setStatusFilter] = useState("");

  const [editId, setEditId] =
    useState(null);

  const [formData, setFormData] =
    useState({
      title: "",
      status: "",
    });

  useEffect(() => {
     const savedCourses =
       localStorage.getItem("courses");
   
     if (savedCourses) {
       setCourses(
         JSON.parse(savedCourses)
       );
     } else {
       fetch(
         "https://jsonplaceholder.typicode.com/posts"
       )
         .then((res) => res.json())
         .then((data) => {
           const formattedData =
             data.slice(0, 10).map(
               (course) => ({
                 ...course,
                 status:
                   Math.random() > 0.5
                     ? "Completed"
                     : "Pending",
               })
             );
   
           setCourses(formattedData);
         })
         .catch((err) =>
           console.log(err)
         );
     }
   }, []);

  useEffect(() => {
    localStorage.setItem(
      "courses",
      JSON.stringify(courses)
    );
  }, [courses]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setCourses(
        courses.map((course) =>
          course.id === editId
            ? {
                ...course,
                ...formData,
              }
            : course
        )
      );

      setEditId(null);
    } else {
      setCourses([
        ...courses,
        {
          id: Date.now(),
          ...formData,
        },
      ]);
    }

    setFormData({
      title: "",
      status: "",
    });
  };

  const deleteCourse = (id) => {
    setCourses(
      courses.filter(
        (course) =>
          course.id !== id
      )
    );
  };

  const editCourse = (course) => {
    setEditId(course.id);

    setFormData({
      title: course.title,
      status: course.status,
    });
  };

  const filteredCourses =
    courses.filter((course) => {
      const matchSearch =
        course.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchStatus =
        statusFilter === "" ||
        course.status ===
          statusFilter;

      return (
        matchSearch &&
        matchStatus
      );
    });

  const totalCourses =
    courses.length;

  const completedCourses =
    courses.filter(
      (c) =>
        c.status ===
        "Completed"
    ).length;

  const pendingCourses =
    courses.filter(
      (c) =>
        c.status ===
        "Pending"
    ).length;

  const logout = () => {
    localStorage.removeItem(
      "isAuth"
    );
    window.location.href = "/";
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <button onClick={logout} className="logout-btn">
        Logout
      </button>
  

        <div className="stats-container">
           <div className="card">
             <h3>Total Courses</h3>
             <p>{totalCourses}</p>
           </div>
         
           <div className="card">
             <h3>Completed</h3>
             <p>{completedCourses}</p>
           </div>
         
           <div className="card">
             <h3>Pending</h3>
             <p>{pendingCourses}</p>
           </div>
      </div>
      <SearchFilter
        search={search}
        setSearch={setSearch}
        statusFilter={
          statusFilter
        }
        setStatusFilter={
          setStatusFilter
        }
      />

      <CourseForm
        formData={formData}
        handleChange={
          handleChange
        }
        handleSubmit={
          handleSubmit
        }
        editId={editId}
      />

      <CourseTable
        courses={
          filteredCourses
        }
        editCourse={
          editCourse
        }
        deleteCourse={
          deleteCourse
        }
      />
    </div>
  );
};

export default Dashboard;