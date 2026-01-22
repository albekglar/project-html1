import './App.css'
import { BrowserRouter,Routers,Route } from 'react-router-dom'
import Home from './components/Home'
import Register from './components/Register'
import Layuot from './components/Layuot'
import Login from './components/Login'

function App() {

  return (
        <BrowserRouter>
                  <Routers>
                        <Route path="/" element={<Layuot/>} >
                              <Route element={<Home/>} />
                              <Route path='/register' element={<Register/>}/>
                              <Route path='/login' element={<Login/>}/>
                        </Route>
                  </Routers>
        </BrowserRouter>
  )
}

export default App
