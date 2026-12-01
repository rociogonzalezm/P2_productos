import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Spinner from 'react-bootstrap/Spinner'
import Header from './Header.jsx'

function App() {
  

  return (
    <>
      <Header/>
      <Spinner id="mySpinner" className="loading" animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
      </Spinner>
    </>
  )
}

export default App
