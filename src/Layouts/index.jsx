import React, { Suspense } from "react";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <React.Fragment>
      <div id="layout-wrapper" className="bg-navy">
        <Suspense
          fallback={
            <div className="main-content">
              <div className="page-content px-3" />
            </div>
          }
        >
          <div className="main-content">
            {children}
            <Footer />
          </div>
        </Suspense>
      </div>
    </React.Fragment>
  );
};

export default Layout;
