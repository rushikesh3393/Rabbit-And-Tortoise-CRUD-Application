import React, { useContext, useEffect, useState } from "react";
import { useParams } from 'react-router-dom';
import { listContext } from "../App";

const ViewEmployee = () => {
   const {employeeList,setEmployeeList}=useContext(listContext);
   const [viewData,setViewData]=useState("");

  const {id}=useParams();

  useEffect(
    ()=>{
      if(id)
      {
         const filtered=employeeList.filter((_,index)=>index+1 ==id);
         setViewData(filtered[0]);
      }
    },[id]);
  return (
     <div className="container-fluid">
      <div className="row mt-4">
        <div className="col-12 px-3">
          <div className="card">
            <div className="card-header d-flex justify-content-between">
              <h4>Employee List</h4>
            </div>
            <div className="card-body">
              <table className="table table-striped border">
                <thead>
                  <tr>
                    <th className="text-center">Id</th>
                    <th className="text-center">Name</th>
                    <th className="text-center">Email</th>
                    <th className="text-center">Contact</th>
                    <th className="text-center">Salary</th>
                    <th className="text-center">Joining Date</th>
                    <th className="text-center">Education</th>
                    <th className="text-center">Performance</th>
                    <th className="text-center">Role</th>
                  </tr>
                </thead>
                <tbody>
                    <tr>
                         <td className="text-center">{viewData.EmployeeId}</td>
                         <td className="text-center">{viewData.EmployeeName}</td>
                         <td className="text-center">{viewData.EmployeeEmail}</td>
                         <td className="text-center">{viewData.EmployeeContact}</td>
                         <td className="text-center">{viewData.EmployeeSalary}</td>
                         <td className="text-center">{viewData.EmployeeJoining}</td>
                         <td className="text-center">{viewData.EmployeeEducation}</td>
                         <td className="text-center">{viewData.EmployeePerformance}</td>
                         <td className="text-center">{viewData.EmployeeRole}</td>
                         
                     </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default ViewEmployee;
