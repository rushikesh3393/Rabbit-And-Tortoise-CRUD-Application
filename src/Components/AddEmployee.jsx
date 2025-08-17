import React, { useState, useContext, useEffect } from 'react';
import { listContext } from "../App";
import { useLocation, useNavigate } from 'react-router-dom';

const AddEmployee = () => {
  const { employeeList, setEmployeeList } = useContext(listContext);

  const [updating, setUpdating] = useState(false);
  const { state } = useLocation();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    EmployeeId: "",
    EmployeeName: "",
    EmployeeEmail: "",
    EmployeeContact: "",
    EmployeeRole: "",
    EmployeeJoining: "",
    EmployeeSalary: "",
    EmployeeEducation: "",
    EmployeePerformance: "Normal"
  });

  const [nameValid, setNameValid] = useState(false);
  const [emailValid, setEmailValid] = useState(false);
  const [contactValid, setContactValid] = useState(false);

  const handler = (e) => {
    const { name, value } = e.target;
    setEmployee({
      ...employee,
      [name]: value
    });

    if (name === "EmployeeName") validateName(value);
    if (name === "EmployeeEmail") validateEmail(value);
    if (name === "EmployeeContact") validateContact(value);
  };

  let validateName = (vname) => 
    {
    let b = true;
    if (vname.length === 0) 
      {
      b = false;
    } 
    else 
      {
      for (let i = 0; i < vname.length; i++) 
        {
        let ch = vname.charAt(i);
        if (
          !( (ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z") ||ch === " ")) 
          {
          b = false;
          break;
        }
      }
    }
    setNameValid(b);
  };

  let validateEmail = (mail) => {
    let b = false;
    if (mail.includes("@") && mail.includes(".") && mail.indexOf("@") > 0) {
      b = true;
    }
    setEmailValid(b);
  };

  let validateContact = (num) => {
    let b = true;
    if (!(num.length==10)) {
      b = false;
    } else {
      for (let i = 0; i < num.length; i++) {
        let ch = num.charAt(i);
        if (!(ch >= "0" && ch <= "9")) {
          b = false;
          break;
        }
      }
    }
    setContactValid(b);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nameValid || !emailValid || !contactValid) {
      alert("Please correct the errors before submitting.");
      return;
    }

    if (!updating) {
      setEmployeeList([...employeeList, employee]);
    } else {
      const updatedList = employeeList.map((item, index) =>
        index === state.ind ? { ...item, ...employee } : item
      );
      setEmployeeList(updatedList);
      setUpdating(false);
    }

    setEmployee({
      EmployeeId: "",
      EmployeeName: "",
      EmployeeEmail: "",
      EmployeeContact: "",
      EmployeeRole: "",
      EmployeeJoining: "",
      EmployeeSalary: "",
      EmployeeEducation: "",
      EmployeePerformance: "Normal"
    });

    setNameValid(false);
    setEmailValid(false);
    setContactValid(false);

    navigate("/");
  };

  useEffect(() => {
    if (state?.data) {
      setUpdating(true);
      setEmployee({ ...state.data });
    }
  }, [state]);

  return (
    <div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="card mt-4">
              <div className="card-header">
                <h4>{updating ? "Update Employee" : "Add Employee"}</h4>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="row row-gap-5">
                    <div className="col-3">
                      <label>Employee ID</label>
                      <input
                        type="text"
                        placeholder="Enter ID"
                        value={employee.EmployeeId}
                        name="EmployeeId"
                        className="form-input"
                        onChange={handler}
                      />
                    </div>
                    <div className="col-3">
                      <label>Employee Name</label>
                      <input
                        type="text"
                        placeholder="Enter Name"
                        value={employee.EmployeeName}
                        name="EmployeeName"
                        className="form-input"
                        onChange={handler}
                      />
                      {nameValid ? (
                        <span style={{ color: "green" }}>Valid Name</span>
                      ) : (
                        <span style={{ color: "red" }}>Invalid Name</span>
                      )}
                    </div>
                    <div className="col-3">
                      <label>Employee Email</label>
                      <input
                        type="text"
                        placeholder="Enter Email"
                        value={employee.EmployeeEmail}
                        name="EmployeeEmail"
                        className="form-input"
                        onChange={handler}
                      />
                      {emailValid ? (
                        <span style={{ color: "green" }}>Valid Email</span>
                      ) : (
                        <span style={{ color: "red" }}>Invalid Email</span>
                      )}
                    </div>
                    <div className="col-3">
                      <label>Employee Contact</label>
                      <input
                        type="text"
                        placeholder="Enter Contact"
                        value={employee.EmployeeContact}
                        name="EmployeeContact"
                        className="form-input"
                        onChange={handler}
                      />
                      {contactValid ? (
                        <span style={{ color: "green" }}>Valid Contact</span>
                      ) : (
                        <span style={{ color: "red" }}>Invalid Contact</span>
                      )}
                    </div>
                    <div className="col-3">
                      <label>Role</label>
                      <input
                        type="text"
                        placeholder="Enter Role"
                        className="form-input"
                        value={employee.EmployeeRole}
                        name="EmployeeRole"
                        onChange={handler}
                      />
                    </div>
                    <div className="col-3">
                      <label>Joining Date</label>
                      <input
                        type="date"
                        placeholder="Enter Date"
                        className="form-input"
                        value={employee.EmployeeJoining}
                        name="EmployeeJoining"
                        onChange={handler}
                      />
                    </div>
                    <div className="col-3">
                      <label>Salary</label>
                      <input
                        type="text"
                        placeholder="Enter Salary"
                        className="form-input"
                        value={employee.EmployeeSalary}
                        name="EmployeeSalary"
                        onChange={handler}
                      />
                    </div>
                    <div className="col-3">
                      <label>Education</label>
                      <input
                        type="text"
                        placeholder="Enter Education"
                        className="form-input"
                        value={employee.EmployeeEducation}
                        name="EmployeeEducation"
                        onChange={handler}
                      />
                    </div>
                    <div className="col-3">
                      <label>Performance</label>
                      <select
                        className="form-input"
                        name="EmployeePerformance"
                        value={employee.EmployeePerformance}
                        onChange={handler}
                      >
                        <option value="Normal">Normal</option>
                        <option value="Poor">Poor</option>
                        <option value="Average">Average</option>
                        <option value="Excellent">Excellent</option>
                      </select>
                    </div>
                    <div className="row">
                      <div className="col-12 d-flex justify-content-end">
                        <button className="btn btn-primary">
                          {updating ? "UPDATE" : "SUBMIT"}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;

