function EmployeeTable(props) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Department</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {props.employees.map((employee) => (
          <tr key={employee.id}>
            <td>{employee.name}</td>
            <td>{employee.email}</td>
            <td>{employee.role}</td>
            <td>{employee.department}</td>
            <td>
              <button
                className="delete-btn"
                onClick={() => props.handleDelete(employee.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
        {props.employees.length === 0 && (
          <tr>
            <td colSpan="5">No employees found.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
export default EmployeeTable;
