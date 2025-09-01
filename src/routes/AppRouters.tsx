
import {Route,Routes,BrowserRouter} from 'react-router-dom'
import { Header } from '../layouts/Header'
import About from '../pages/About'
import Home from '../pages/Home'

export const AppRouters = () => {
  return (
    <BrowserRouter>
     <Routes>
      <Route  path='/' element={<Header/>}>
         <Route index element={<Home/>}/>
         <Route  path='about' element={<About/>}/>
      </Route>
     
     </Routes>
    </BrowserRouter>
  )
}

