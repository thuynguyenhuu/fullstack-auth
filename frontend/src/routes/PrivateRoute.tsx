import { Navigate } from 'react-router-dom';
import { type JSX } from 'react';

interface PrivateRouteProps {
  children: JSX.Element;
}

const isAuthenticated = (): boolean => {
  // Replace with your real auth logic — e.g., token in localStorage
  return !!localStorage.getItem('accessToken');
};

const PrivateRoute = ({ children }: PrivateRouteProps): JSX.Element => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;