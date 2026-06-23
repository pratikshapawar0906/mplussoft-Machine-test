import React from 'react'

const studentForm = ({
    formData,
  handleChange,
  handleSubmit,
  editId
}) => {

    
  

  return (
    <>
        <form action="" className=""  onSubmit={handleSubmit}>
           <input type="text"   name='name'  value={formData.name}   onChange={handleChange} required />
           <input type="text"   name='address'  value={formData.address}   onChange={handleChange} required />
           <input type="text"   name='class'  value={formData.class}   onChange={handleChange} required />

           <button type='submit'>
             { editId ? "update Student" : "Add Student"}
           </button>
        </form>
    </>
  )
}

export default studentForm
