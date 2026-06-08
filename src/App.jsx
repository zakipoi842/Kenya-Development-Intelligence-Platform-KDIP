import { useState } from 'react'
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import './App.css'
import Navbar from "./components/Navbar";
import HomePage from './components/home';
import { Home } from 'lucide-react';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <HomePage />
      
    </>
  )
}

export default App
