import React from "react";
import { ToastContainer } from "react-toastify";
import DashboardData from "./DashboardData";
import DashboardHeader from "../../Componets/DashboardHeader/DashboardHeader";

export const Dashboard = () => {
  return (
    <>
      <ToastContainer />
      <DashboardHeader />
      <DashboardData />
    </>
  );
};
