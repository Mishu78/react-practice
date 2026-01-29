import { useState } from "react";
export default function Passenger(){
    const [passenger,setPassenger]=useState(10);
    const handleAdd = () => {
    const newPassenger=passenger+1;
    setPassenger(newPassenger);
    }

    const handleReduce = () => {
    const newPassenger=passenger-1;
    setPassenger(newPassenger);
    }


const stylePassenger={
    margin:"20px",
    padding:"20px",
    border:"3px solid blue",
    borderRadius:"20px"
}
return(
    <div style={stylePassenger}>
        <h2>Passengers:{passenger}</h2>
        <button onClick={handleAdd}>Add</button>
        <button onClick={handleReduce}>Reduce</button>
    </div>
)
}