import cn from "classnames";

const DashboardContainer = ({ children, className }) => {
  return <div className={cn("w-11/12 mx-auto", className)}>{children}</div>;
};

export default DashboardContainer;
