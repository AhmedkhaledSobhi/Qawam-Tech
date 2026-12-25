import { Navigate } from "react-router";
import AccessDenied from "./AccessDenied";
import axios from "axios";

const readUserInfo = () => {
  try {
    const raw = localStorage.getItem("userInfo");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const AuthProtected = (props) => {
  const userInfo = readUserInfo();

  if (!userInfo || !userInfo?.client) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (
    props.moduleName &&
    typeof checkModuleExists === "function" &&
    !checkModuleExists(props.moduleName)
  ) {
    return <AccessDenied />;
  }
  if (
    props.permissionName &&
    typeof checkUserRoles === "function" &&
    !checkUserRoles(props.moduleName, props.permissionName)
  ) {
    return <AccessDenied />;
  }
  return <>{props.children}</>;
}

const AccessRoute = ({ component: Component, ...rest }) => {
  return (
    <Route
      {...rest}
      render={(props) => {
        return <Component {...props} />;
      }}
    />
  );
};

export { AuthProtected, AccessRoute };