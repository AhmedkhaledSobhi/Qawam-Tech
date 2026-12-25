import { Suspense } from "react";

const NonAuthLayout = ({ children }) => {
  return (
    <Suspense
      fallback={
        <div
          className="flex items-center justify-center"
          style={{ height: "100vh", width: "100vw" }}
        >
          <div
            className="size-8 animate-spin rounded-full border-2 border-teal border-t-transparent"
            role="status"
            aria-label="Loading"
          />
        </div>
      }
    >
      {children}
    </Suspense>
  );
};

export default NonAuthLayout;
