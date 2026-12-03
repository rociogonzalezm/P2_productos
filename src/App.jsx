
import './App.css'
import Spinner from 'react-bootstrap/Spinner'
import Header from './Header.jsx'
import SearchPage from './SearchPage.jsx'
import CONFIG from './config/config.js'
import {mockdata} from './constants/products.js'
import { useState } from 'react'

function App() {
  console.log("que falla")
  const[productos, setProductos] = useState(mockdata.products)
  const[filtro, setFiltro] = useState("")
  console.log(productos)
  console.log(filtro)

  async function callServer(){
    if (CONFIG.use_server){
      try{
        const resultado = await fetch(CONFIG.server_url)
        const datos = await resultado.json()
        setProductos(datos.products)
        console.log("se ha llamado")
        console.log(productos)

      }catch(error){
        console.log(error.message)
      } 
    } else{
      setProductos(mockdata.products)
      console.log("con mocks")
      console.log(productos)
    }
  }

  return (
    <>
      <Header/>
      <SearchPage theproducts={productos} onClick={callServer} onChange={setFiltro}/>
      <Spinner id="mySpinner" className="loading" animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
      </Spinner>
      
    </>
  )
}

export default App
