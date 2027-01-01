import { useState, useEffect } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import "./App.css";
function App() {
 
const [employees, setEmployees] = useState(() => {
  const savedEmployees = localStorage.getItem("employees");
  return savedEmployees ? JSON.parse(savedEmployees) : [];
});
useEffect(() => {
  localStorage.setItem(
    "employees",
    JSON.stringify(employees)
  );
}, [employees]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    department: ""
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEmployee = {
      id: Date.now(),
      ...formData
    };
    setEmployees([...employees, newEmployee]);
    setFormData({
      name: "", email: "",role: "",department: ""});
    setShowForm(false);
  };
const [deleteId, setDeleteId] = useState(null);
const handleDelete = (id) => {
  setDeleteId(id);
};
const confirmDelete = () => {
  setEmployees(
    employees.filter((employee) => employee.id !== deleteId)
  );
  setDeleteId(null);
};

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()) ||
    employee.email.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="dashboard">
      <header className="header">
        <h1> Employee Management</h1>
        <button
          className="add-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Employee
        </button>
      </header>
      <input type="text" className="search"placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)}/>

      <EmployeeTable
        employees={filteredEmployees}
        handleDelete={handleDelete}
      />
      {showForm && (
        <EmployeeForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          handleCancel={() => setShowForm(false)}
        />
      )}

{deleteId !== null && (
  <div className="modal">
    <div className="delete-box">
      <h2>Confirm Deletion</h2>
      <div className="delete-message">
        <p>
          Are you sure you want to delete this employee?
        </p>
      </div>
      <div className="delete-actions">
        <button
          className="cancel-btn"
          onClick={() => setDeleteId(null)} >Cancel</button>
        <button
          className="confirm-delete-btn"
          onClick={confirmDelete}>Delete</button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}
export default App;
