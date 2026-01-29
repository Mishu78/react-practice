import { useState } from "react";

export default function Student(){
    const [student,setStudent]=useState(10);
    const handleAdd = () => {
        const newStudent=student+1;
        setStudent(newStudent);
    }

    const handleRemove= ()=> {
  const newStudent=student-1;
  setStudent(newStudent);
    }
    const studentStyle={
   margin:"15px",
   border:"2px solid tomato",
   padding:"15px",
   borderRadius:"15px"
    }
    return(
        <div style={studentStyle}>
            <h3>Students:{student}</h3>
            <button onClick={handleAdd}>Add</button>
            <button onClick={handleRemove}>Remove</button>
        </div>
    )
}