import Login from "@/pages/Authentication/Login";
import Register from "@/pages/Authentication/Register";
import EnterPOS from "@/pages/Pos/EnterPOS";
import { Navigate } from "react-router";


const HomeRoute = (props) => {
  const isHomeExists =
    checkUserRoles("home", "home_show") || checkModuleExists("home");

  if (!isHomeExists) {
    const firstAllowedRoute = getFirstPermittedRoute();
    if (firstAllowedRoute && firstAllowedRoute !== "/Home") {
      return (
        <Navigate
          to={firstAllowedRoute}
          replace
        />
      );
    }
  }

  return <Home {...props} />;
};
const authProtectedRoutes = [
  {
    path: "/Home",
    component: <HomeRoute />,
  },
]
const accessableRoutes = [
  { path: "*", component: <Navigate to="/Home" /> },
]
const publicRoutes = [
  { path: "/login", component: <Login /> },
  { path: "/register", component: <Register /> },
]

const pos = [
  {
    path: "/pos",
    component: <EnterPOS />,
    moduleName: "pos",
  },
];

export { authProtectedRoutes, publicRoutes, pos, accessableRoutes };
