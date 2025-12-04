import { createContext } from "react";
import type { Employee } from "../types/typeEmployee";

type Auth = {
  employee: Employee | null;
  login: (employee: Employee) => void;
  logout: () => void;
  loadingAuth: boolean;
};

export const AuthContext = createContext<Auth | null>(null);
