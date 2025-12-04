import EmployeeCard from "../../comp/employeeCard/EmployeeCard";
import { employeesData } from "../../db/employee";

export default function Employees() {
  return (
    <div>
      {/* <table className="employee-details">
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Salary</th>
          <th>Role</th>
        </tr>
      </table> */}

      {employeesData.map((employee) => {
        return (
          <div className="card-container">
            <EmployeeCard
              name={employee.name}
              email={employee.email}
              salary={employee.salary}
              role={employee.role}
            />
          </div>
        );
      })}
    </div>
  );
}
