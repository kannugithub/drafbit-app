import { Topbar } from "./Componets/Topbar/Topbar.jsx";
import Homepage from "./Componets/Homepage/Homepage.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/Scss/style.scss";
import { Login } from "./pages/Login/Login";
import { SignUp } from "./pages/signUp/SignUp";
import { Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Reset } from "./pages/reset/Reset";
import { VerifyOTP } from "./pages/verifyOtp/VerifyOTP";
import { SetPassword } from "./pages/setPassword/SetPassword";
import { Dashboard } from "./pages/Dashboard/Dashboard";
import DashboardView from "./Componets/Workspace/DashboardView.js";
import Footer from "./Componets/Footer/Footer.js";
import { ToastContainer } from "react-toastify";

import { SignUpVerifyOtp } from "./pages/signUp/SignUpVerifyOtp/SignUpVerifyOtp.js";
import PrivateRoutes from "./PrivateRoutes/PrivateRoutes.js";

function App() {
  const location = useLocation();

  return (
    <>
      <ToastContainer />
      <div className="App">
        <Routes>
          {location.pathname === "/SignUp" || "/dashboard" ? "" : <Topbar />}
          {/* <Route element={<PrivateRoutes />}> */}
          {/* <Route path="/workspace" element={<DashboardView />} />
          <Route path="/dashboard" element={<Dashboard />} /> */}
          {/* </Route> */}

          {/* <Route element={<Login />}> */}
          <Route path="/" element={<Homepage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/reset" element={<Reset />} />
          <Route path="/verifyOTP" element={<VerifyOTP />} />
          <Route path="/reset" element={<Reset />} />
          <Route path="/setPassword" element={<SetPassword />} />
          <Route path="/signup-verifyOTP" element={<SignUpVerifyOtp />} />
          <Route path="/workspace" element={<DashboardView />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* </Route> */}

          {location.pathname === "/dashboard" || "/workspace" ? "" : <Footer />}
        </Routes>
      </div>
    </>
  );
}

export default App;
