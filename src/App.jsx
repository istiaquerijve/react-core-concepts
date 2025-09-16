import Counter from './counter'
import BatMan from './plyer'
import './App.css'

function App() {

  function handleClick() {
    alert("I am clicked")
  }
  const handleClick2 = () => {
    alert("clicked 2")
  }
  const handleAdd = (num) => {
    const newNum = num + 5;
    alert(newNum)
  }
  return (
    <>
      
      <h3>Vite + React</h3>
      <BatMan></BatMan>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me 2</button>
      <button onClick={() => handleAdd(10)}>Click Me 3</button>
    
    </>
  )
}

export default App
