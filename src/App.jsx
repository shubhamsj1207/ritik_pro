import React from "react"
import {BrowserRouter as Router,Routes,Route,Navigate} from 'react-router-dom'
import Registerform from "../auth/Registerform";
import Loginform from "../auth/Loginform";
import Dashboard from "../pages/Dashboard";
import HomePage from "../pages/HomePage";
import { useSelector } from "react-redux";

const App=()=> {
  
const token = useSelector(state => state.auth.token) || localStorage.getItem('token');
  return (
    <>
      <Router>
        <Routes>
           <Route path="/" element={<HomePage />} />
          <Route path="/registeration" element={<Registerform/>} />
         <Route path="/login" element={<Loginform/>} /> 

         <Route
          path="/dashboard/*"
          element={token ? <Dashboard /> : <Navigate to="/login" replace />}
        />
        <Route path='*' element={<Navigate to={token ? '/dashboard':'/login'} replace />}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
