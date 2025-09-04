import { useAtom } from "jotai";
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { loginAtom } from "./atoms/auth";

type ProtectedRouteProps = {
  children: ReactNode;
};

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [login] = useAtom(loginAtom);

  if (!login) {
    return <Navigate to="/" replace />;
  }

  return children;
}
