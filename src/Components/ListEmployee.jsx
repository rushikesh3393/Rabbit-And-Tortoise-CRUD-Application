import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { listContext } from "../App";

const ListEmployee = () => {
    const {employeeList,setEmployeeList}=useContext(listContext);

    const navigate=useNavigate();
    
    const handleView=(index)=>{
        navigate(`/viewEmployee/${index+1}`)
    }

    const handleDelete=(ind)=>
    {
        const employeeDelete=employeeList.filter((_,index)=>index!=ind);
        setEmployeeList(employeeDelete);
    }

    const handleUpdate=(emp,index)=>
    {
       navigate("/addEmployee",{state:{data:emp,ind:index}});
    }

  return (
    <div className="container-fluid">
      <div className="row mt-4">
        <div className="col-12 px-3">
          <div className="card">
            <div className="card-header d-flex justify-content-between">
              <h4>Employee List</h4>
              <NavLink to='/addEmployee' className="btn btn-primary">Add Employee</NavLink>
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
                    <th className="text-center">Role</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                    {
                      employeeList.map((employee,index)=>{
                        return(
                           <tr>
                              <td className="text-center">{index+1}</td>
                               <td className="text-center">{employee.EmployeeName}</td>
                               <td className="text-center">{employee.EmployeeEmail}</td>
                               <td className="text-center">{employee.EmployeeContact}</td>
                               <td className="text-center">{employee.EmployeeSalary}</td>
                               <td className="text-center">{employee.EmployeeRole}</td>
                               <td className="text-center">
                                <i className="fa-solid fa-eye pe-4 text-primary pointer" onClick={()=>handleView(index)}></i>
                                <i className="fa-solid fa-trash pe-4 text-danger pointer" onClick={()=>handleDelete(index)}></i>
                                <i className="fa-solid fa-pen-to-square pe-4 text-success pointer" onClick={()=>handleUpdate(employee,index)} ></i>
                               </td>
                           </tr>
                            );
                        })
                    }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ListEmployee;
