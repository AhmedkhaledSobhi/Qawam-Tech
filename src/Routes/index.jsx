import { Routes, Route } from "react-router";//routes
import { accessableRoutes, authProtectedRoutes, pos, publicRoutes } from "./allRoutes";
import { AuthProtected } from "./AuthProtected";
import VerticalLayout from "../Layouts/index";
import LayoutsPos from "../LayoutsPos";
import NonAuthLayout from "../Layouts/NonAuthLayout";

const Index = () => {
  return (
    <div>
      <Routes>
        {/* Public Routes */}
        {publicRoutes.map((route, idx) => (
          <Route
            path={route.path}
            element={<NonAuthLayout>{route.component}</NonAuthLayout>}
            key={idx}
            exact={true}
          />
        ))}

        {/* Auth Protected Routes with Permissions */}
        {authProtectedRoutes.map((route, idx) => (
          <Route
            path={route.path}
            element={
              <AuthProtected
                moduleName={route.moduleName}
                permissionName={route.permissionName}
              >
                <VerticalLayout>{route.component}</VerticalLayout>
              </AuthProtected>
            }
            key={idx}
            exact={true}
          />
        ))}

        {accessableRoutes.map((route, idx) => (
          <Route
            path={route.path}
            element={route.component}
            key={`access-${idx}`}
          />
        ))}

        {/* POS Routes */}
        {pos.map((route, idx) => (
          <Route
            path={route.path}
            element={
              <AuthProtected
                moduleName={route.moduleName}
                permissionName={route.permissionName}
              >
                <LayoutsPos>{route.component}</LayoutsPos>
              </AuthProtected>
            }
            key={idx}
            exact={true}
          />
        ))}
      </Routes>
    </div>
  )
};
export default Index;


