import { useAuth } from "./useAuth";
import { useNavigate } from "react-router-dom";

export function useAuthRequired() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate("/login");
    return false;
  }

  return true;
}