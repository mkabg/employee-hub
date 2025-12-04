import { useEffect, useState, useCallback, useMemo } from "react";
import { AuthContext } from "./AuthContext";
import type { Employee } from "../types/typeEmployee";
import { AUTH_STORAGE_KEY } from "../constants/storageKeys";
import type { StoreEmployee } from "../types/storeEmployee";
import { getEmployeeById } from "../services/employeeService";


export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);

  const login = useCallback((employee: Employee) => {
    const storeEmployee: StoreEmployee = {id: employee.id, email: employee.email}
    setEmployee(employee);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(storeEmployee));
  }, []);

  const logout = useCallback(() => {
    setEmployee(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ employee, login, logout, loadingAuth }),
    [employee, login, logout, loadingAuth]
  );

  function isStoredEmployee(employee: unknown): employee is StoreEmployee {
    if (typeof employee === "object" && employee !== null) {
      const e = employee as Record<string, unknown>;
      if (
        typeof e.id !== "number" ||
        typeof e.email !== "string" 
      ) {
        return false;
      }
      return true;
    }
    return false;
  }

  useEffect(() => {
    const storedEmployee = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedEmployee) {
      setLoadingAuth(false);
      return;
    }
    try {
      const emp: unknown = JSON.parse(storedEmployee);
      if (!isStoredEmployee(emp)) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        return;
      }

      // get the full employee
      const fullEmployee = getEmployeeById(emp.id);
      if (!fullEmployee) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        return;
      }
      setEmployee(fullEmployee);

    } catch (error) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } finally {
      setLoadingAuth(false);
    }
  }, []);
  return (
    <AuthContext.Provider value={ value }>
      {loadingAuth && <div>Loading...</div>}
      {!loadingAuth && children}
    </AuthContext.Provider>
  );
}
