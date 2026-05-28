import { Navigate } from "react-router-dom";
import Spinner from "../ui/Spinner";
import { useUser } from "../features/authentication/useUser";
import { useLogOut } from "../features/authentication/useLogOut";
import { useEffect } from "react";
import toast from "react-hot-toast";

function ProtectedRoute({ children, allowedRoles }) {
  const { user, isLoading, profile, isAuthenticated } = useUser();

  const { signOut } = useLogOut();

  useEffect(() => {
    if (
      !isLoading &&
      isAuthenticated &&
      allowedRoles &&
      !allowedRoles.includes(profile?.role)
    ) {
      toast.error(
        "You don't have permission to access this page. Please log in with an authorized account.",
      );
      signOut({
        showToast: false,
      });
    }
  }, [isLoading, isAuthenticated, profile, allowedRoles, signOut]);

  if (isLoading) return <Spinner />;

  if (!isAuthenticated) return <Navigate to="/" replace />;

  if (allowedRoles && !allowedRoles.includes(profile?.role)) {
    return <Spinner />;
  }

  return children;
}

export default ProtectedRoute;
