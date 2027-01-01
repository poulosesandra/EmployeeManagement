function EmployeeForm(props) {
  return (
    <div className="modal">
      <div className="form-box">
   <h2>Add Employee</h2>
<form onSubmit={props.handleSubmit}>
    <label>Employee Name</label>
          <input type="text" name="name" placeholder="Enter employee name" value={props.formData.name}onChange={props.handleChange}required/>
          <label>Email</label>
          <input type="email" name="email"placeholder="Enter email"value={props.formData.email}onChange={props.handleChange}required />
          <label>Role</label>
          <input type="text"name="role" placeholder="Enter role"value={props.formData.role} onChange={props.handleChange} required />
          <label>Department</label>
          <input type="text" name="department" placeholder="Enter department" value={props.formData.department} onChange={props.handleChange} required/>

          <div className="form-buttons">
            <button type="button" onClick={props.handleCancel}>Cancel </button>
            <button type="submit" className="save-btn">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default EmployeeForm;
