import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RandomNumber from './components/RandomNumber'
import BookList from './components/BookList'
import ToDoList from './components/toDoList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Випадкове число</h1>
      <RandomNumber/>
      <BookList/>
      <ToDoList/>

    </div>
  )
}

export default App
