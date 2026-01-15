import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/NavBar'
import AddTask from './components/AddTask'
import List from './components/List'
import Home from './components/Home'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/list' element={<List />} />
        <Route path='/add-task' element={<AddTask />} />
      </Routes>
    </>
  )
}

export default App
