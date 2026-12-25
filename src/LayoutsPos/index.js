import { createElement } from "react";

const LayoutPos = ({ children }) => {
  return createElement("div", { className: "pos-layout min-h-screen" }, children);
};

export default LayoutPos;
