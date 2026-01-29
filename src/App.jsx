
import './App.css'
import Counter from './Counter';
import Team from './Team';
import Student from './Student';
import Users from './Users';
import Passenger from './Passenger';
import Friends from './Friends';


function App() {
  function handleClick(){
  alert('button clicked');
  }

  const handleClick2 = () =>{
    alert('button 2 clicked');
  }

const addToFive = (num)=> {alert(num+5)};
  return (
    <>
      <h1>Vite + React</h1>
      <Friends></Friends>
      <Users></Users>
      <Passenger></Passenger>
      <Student></Student>
      <Team></Team>
      <Counter></Counter>
      <button onClick={handleClick}>Click me</button>
      <button onClick={handleClick2}>Click me</button>
      <button onClick={() => {alert('third clicked')}}>Click me</button>
      <button onClick = {() =>addToFive(3)} >Four click me</button>
    </>
  )
}

export default App
