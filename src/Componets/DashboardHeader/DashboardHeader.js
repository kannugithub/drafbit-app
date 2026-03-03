import React, { useEffect } from "react";
import logo from "../../assets/Image/logoipsum.png";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import instance from "../../redux/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { userProfile } from "../../redux/actions/authActions";

const DashboardHeader = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const access_token = localStorage.getItem("access_token");
  const user_id = localStorage.getItem("user_id");

  const handleLogout = async () => {
    try {
      const response = await instance.post(
        "logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${access_token}`,
          },
        }
      );

      if (response.status === 200) {
        toast.success(response?.data?.result?.message);

        localStorage.clear("access_token");
        navigate("/");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const getProfile = useSelector((state) => state?.auth?.getProfile);

  useEffect(() => {
    dispatch(userProfile());
  }, []);

  return (
    <>
      <div className="main-dash-header">
        <div className="coustom_container">
          <div className="inner">
            <div className="left-sec">
              <Link to="/">
                <img src={logo} alt="logo" />
              </Link>
            </div>
            <div className="right-sec">
              <Link className="logout-btn" onClick={handleLogout}>
                Logout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardHeader;
