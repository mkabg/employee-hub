import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

type ProtectedRouteProps = {
    children: ReactNode;
}

export default function ProtectedRoute({children}: ProtectedRouteProps) {
    const { employee, loadingAuth} = useAuth();
    const location = useLocation();
    if (loadingAuth) {
        return <div>Loading...</div>
    }

    if (!employee) {
        return <Navigate to='/login' replace state={{from: location}}/>
    }

    return <>{children}</>
}
