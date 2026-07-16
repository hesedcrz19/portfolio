import { Navigate } from 'react-router';

export function RedirectToLang({ language }) {
  return <Navigate to={`/${language}/`}></Navigate>;
}
