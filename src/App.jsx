
import './App.css'
import Spinner from 'react-bootstrap/Spinner'
import Header from './Header.jsx'
import SearchPage from './SearchPage.jsx'

function App() {
  

  return (
    <>
      <Header/>
      <SearchPage theproducts={productos}/>
      <Spinner id="mySpinner" className="loading" animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
      </Spinner>
    </>
  )
}

export default App
