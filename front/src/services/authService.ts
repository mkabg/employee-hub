import type { Employee } from "../types/typeEmployee";
import {findEmployee} from "./employeeService";

export default function validateCredentials(
  email: string,
  password: string
): Employee | null {
  const employee = findEmployee(email, password);
  return employee || null;
}


