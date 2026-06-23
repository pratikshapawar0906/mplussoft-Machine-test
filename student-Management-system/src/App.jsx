import { useEffect, useState } from 'react'
import './App.css'
import SearchBar from './component/seachbar';
import StudentForm from './component/StudentForm.jsx';
import StudentTable from './component/studentTable';
import Pagination from './component/Pagination.jsx';

function App() {
  const [student,setStudent] = useState([])
   const [darkMode, setDarkMode] = useState(false);
  const [search,setSearch]=useState("")
  const [formData,setFormData]=useState({
    name:'',
    address:'',
    class:"",
  })


 
  const [editId,setEditId]=useState(null)
  const [filterClass, setFilterClass] = useState("");

  const [showModal, setShowModal] =useState(false);

  const [deleteId, setDeleteId] =useState(null);

  


 useEffect(() => {
  const studentData = localStorage.getItem("students");

  if (
    studentData &&
    JSON.parse(studentData).length > 0
  ) {
    setStudent(JSON.parse(studentData));
  } else {
    fetch(
      "https://jsonplaceholder.typicode.com/users"
    )
      .then((res) => res.json())
      .then((data) => {
        setStudent(data);

        localStorage.setItem(
          "students",
          JSON.stringify(data)
        );
      });
  }
}, []);

  

  const [currentPage,setCurrentPage]=useState(1);
  const studentsPerPage=5;

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(student));
  }, [student]);


  const handleChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    })

  }

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(editId){
      updateStudent();
      return;
    }

    const newStudent=({
      id: Date.now(),
      ...formData
    })

     const updatedStudents = [
      ...student,
      newStudent,
    ];
  
    setStudent(updatedStudents);
  
    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    setFormData({
      name:'',
      address:'',
      class:"",
    })
  }

  

  const searchStudent=
        student.filter((stu) => {
          const matchSearch = stu.name
            .toLowerCase()
            .includes(search.toLowerCase());
        
          const matchClass =
            filterClass === "" ||
            stu.class === filterClass;
        
          return matchSearch && matchClass;
        });


  const updateStudent=()=>{

    const updatedStudents=(student.map((stu)=>{
       return (editId === stu.id ? { ...stu ,...formData}: stu )
    }))


  setStudent(updatedStudents);

  localStorage.setItem(
    "students",
    JSON.stringify(updatedStudents)
  );

  setEditId(null);

    setEditId(null)

    setFormData({
       name:'',
      address:'',
      class:"",
    })
  }  
  

   const openDeleteModal = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

    const deleteStudentId = (id) => {
    const updatedStudents =
      student.filter(
        (stu) => stu.id !== id
      );
  
    setStudent(updatedStudents);
  
    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

     setShowModal(false);
     setDeleteId(null);
  };

  

 

  const lastIndex=currentPage*studentsPerPage;
  const firstIndex=lastIndex-studentsPerPage;
  
  const currentStudents=searchStudent.slice(firstIndex,lastIndex);

  

  const editStudent=(stu)=>{
     setEditId(stu.id)

     setFormData({
       name:stu.name,
      address:
      typeof stu.address === "object"
        ? stu.address.city
        : stu.address,
        class: stu.class || "",
     })
  }

  
      
      


  return (
    <>

    <div  className={darkMode ? "app dark" : "app"}>
        <h1 className="">Student Mangement System</h1>

        <button onClick={() => setDarkMode(!darkMode)} >
          {darkMode ? "Light Theme" : "Dark Theme"}
        </button>

         <SearchBar  search={search} setSearch={setSearch}  setCurrentPage={setCurrentPage}    />

         <StudentForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} editId={editId}
        />
        

         <StudentTable students={currentStudents} editStudent={editStudent} openDeleteModal={openDeleteModal}
        />

        <Pagination  totalStudents={searchStudent.length}  studentsPerPage={studentsPerPage}  currentPage={currentPage}  setCurrentPage={setCurrentPage}
/>

         {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete Student</h3>

            <p>
              Are you sure you want to delete this
              student?
            </p>

            <button
              className="delete"
              onClick={()=> deleteStudentId(deleteId) }
            >
              Yes Delete
            </button>

            <button
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
       
      
    </>
  )
}

export default App
