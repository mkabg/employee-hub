import type { Employee } from "../types/typeEmployee";
import { employeesData } from "../db/employee";

function findEmployee(
  email: string,
  password: string
): Employee | null {
  const employee = employeesData.find(
    (e) => e.email === email && e.password === password
  );
  return employee || null;
}

function getEmployeeById(id: number): Employee | null {
  const employee = employeesData.find(e => e.id === id);
  return employee || null;
}

export {
  findEmployee,
  getEmployeeById
}