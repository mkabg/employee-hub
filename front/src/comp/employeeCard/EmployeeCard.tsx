interface EmployeeCardProps {
  name: string;
  email: string;
  salary: number;
  role: string;
}

export default function EmployeeCard({
  name,
  email,
  salary,
  role,
}: EmployeeCardProps) {
  return (
    <table className="employee-details">
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Salary</th>
        <th>Role</th>
      </tr>
      <tr>
        <td>{name}</td>
        <td>{email}</td>
        <td>{salary}</td>
        <td>{role}</td>
      </tr>
    </table>
  );
}
