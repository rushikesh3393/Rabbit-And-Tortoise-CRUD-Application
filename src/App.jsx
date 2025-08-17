import React, { createContext, useState } from 'react';
import './App.css'
import Navbar from './Components/Navbar';
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import ListEmployee from './Components/ListEmployee';
import AddEmployee from './Components/AddEmployee';
import ViewEmployee from './Components/ViewEmployee';

const listContext=createContext();

let App=()=> {
  const [employeeList,setEmployeeList]=useState([]);
  return (
    <>
    <listContext.Provider value={{employeeList,setEmployeeList}}>
       <Router>
        <Navbar/>
        <Routes>
          <Route path='/' element={<ListEmployee/>}></Route>
          <Route path='/addEmployee' element={<AddEmployee/>}></Route>
          <Route path='/viewEmployee' element={<ViewEmployee/>}></Route>
          <Route path='/viewEmployee/:id' element={<ViewEmployee/>}></Route>
        </Routes>
      </Router>
    </listContext.Provider>
      
    </>
  )
}
export {listContext};
export default App;
