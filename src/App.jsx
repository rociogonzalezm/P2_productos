
import './App.css'
import Spinner from 'react-bootstrap/Spinner'
import Header from './Header.jsx'
import SearchPage from './SearchPage.jsx'
import CONFIG from './config/config.js'
import {mockdata} from './constants/products.js'
import { useState } from 'react'

function App() {
  const[productos, setProductos] = useState(null)
  console.log(productos)
  async function callServer(){
    if (CONFIG.use_server){
      try{
        const resultado = await fetch(CONFIG.server_url)
        const datos = await resultado.json()
        setProductos(datos)
        console.log("se ha llamado")

      }catch(error){
        console.log(error.message)
      } 
    } else{
      setProductos(mockdata)
    }
  }

  return (
    <>
      <Header/>
      <SearchPage theproducts={productos} onClick={callServer}/>
      <Spinner id="mySpinner" className="loading" animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
      </Spinner>
    </>
  )
}

export default App
