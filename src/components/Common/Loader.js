import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import LoadingBar from "react-top-loading-bar";
// import {
//   TableSkeleton,
//   FormSkeleton,
//   DetailSkeleton,
//   CardSkeleton,
//   ModalSkeleton,
//   HomeSkeleton,
//   DashboardSkeleton,
// } from "./Skeleton";

// const resolveSkeletonType = () => {
//   const path = window.location.pathname.toLowerCase();
//   const has = (...keys) => keys.some((key) => path.includes(key));

//   if (has("/preview", "/view", "/show")) return "details";
//   if (has("/add", "/edit", "/create", "/setting")) return "form";
//   if (/\/pos(\/|$)/.test(path)) return "spinner";
//   if (path === "/" || has("/home")) return "home";
//   if (has("dashboard", "/analytics")) return "dashboard";
//   return "table";
// };

const Loader = ({
  type,
  rows,
  columns,
  fields,
  count,
  showToolbar = true,
  showPagination = true,
  showBreadcrumb = true,
  showActions = true,
  className = "",
  style,
  error,
  ...rest
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 5));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!error) return;
    toast.error(error, {
      position: "top-center",
      autoClose: 3000,
      toastId: error,
    });
  }, [error]);

  // const renderSkeleton = () => {
  //   switch (type || resolveSkeletonType()) {
  //     case "form":
  //       return (
  //         <FormSkeleton
  //           fields={fields}
  //           columns={columns}
  //           showBreadcrumb={showBreadcrumb}
  //           showActions={showActions}
  //         />
  //       );
  //     case "details":
  //     case "preview":
  //       return <DetailSkeleton itemsRows={rows} showActions={showActions} />;
  //     case "card":
  //     case "stats":
  //       return <CardSkeleton count={count} columns={columns} />;
  //     case "modal":
  //       return <ModalSkeleton fields={fields} />;
  //     case "home":
  //       return <HomeSkeleton />;
  //     case "dashboard":
  //       return <DashboardSkeleton />;
  //     case "spinner":
  //       return (
  //         <div role="status" className="mx-2 mt-2 flex justify-center">
  //           <Loader2 className="size-8 animate-spin text-[#268F87]" />
  //           <span className="sr-only">Loading...</span>
  //         </div>
  //       );
  //     default:
  //       return (
  //         <TableSkeleton
  //           rows={rows}
  //           columns={columns}
  //           showToolbar={showToolbar}
  //           showPagination={showPagination}
  //         />
  //       );
  //   }
  // };

  return (
    <div
      className={`w-full ${className}`}
      style={style}
      data-testid="loader"
      {...rest}
    >
      <LoadingBar
        color="#268F87"
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
      />
      {/* {renderSkeleton()} */}
    </div>
  );
};

export default Loader;