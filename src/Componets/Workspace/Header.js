import React, { useEffect, useState } from "react";
import profile from "../../assets/Image/profile.jpg";
import weather from "../../assets/Image/weather.png";
import {
  Storage,
  Subscript,
  DesignServices,
  Filter,
} from "@mui/icons-material";
import ImageAssetsModal from "../../common/ImageAssetsModal";
import { useNavigate } from "react-router-dom";
import { userProfile } from "../../redux/actions/authActions";
import { useDispatch, useSelector } from "react-redux";

const Header = ({
  openModal,
  closeModal,
  modalOpen,
  uploadThisImageHandler,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(userProfile());
  }, []);

  const getProfile = useSelector((state) => state.auth.getProfile);
  const firstLetter = getProfile?.result?.fname
    ? getProfile.result.fname[0]
    : "";

  const navigateToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <>
      <div className="main-header">
        <div className="inner">
          <div className="left-profile">
            <div
              className="profile-main"
              onClick={navigateToDashboard}
              style={{ cursor: "pointer" }}
            >
              <div className="img-sec">
                {/* <img src={profile} alt="profile" /> */}
                <p className="user_first_letter">{firstLetter}</p>
              </div>
              <div className="name-sec">
                <p>{getProfile?.result?.fname}</p>
              </div>
            </div>
            <div className="tools-sec">
              <span>
                <Storage />
              </span>
              <span>
                <Subscript />
              </span>
              <span>
                <DesignServices />
              </span>
              <span>
                <Filter onClick={() => openModal("direct")} />
              </span>
            </div>
          </div>
          <div className="right-weather">
            <img src={weather} alt="weather" />
          </div>
        </div>
      </div>

      <ImageAssetsModal
        openModal={modalOpen}
        onCloseModal1={closeModal}
        uploadThisImageHandler={uploadThisImageHandler}
      />
    </>
  );
};

export default Header;
