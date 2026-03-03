import React, { useState } from "react";
import { Info, PhoneIphone } from "@mui/icons-material";
import Tooltip from "@mui/material/Tooltip";

import MainScroll from "./RightbarTab/MainScroll";
import ThirdScroll from "./RightbarTab/ThirdScroll";
import SecondTab from "./RightbarTab/SecondTab";
import FourthTab from "./RightbarTab/FourthTab";
import database from "../../assets/Icons/database.svg";
import brush_icon from "../../assets/Icons/brush_icon.svg";
import magic_icon from "../../assets/Icons/magic_icon.svg";
import painticon from "../../assets/Icons/painticon.svg";
import { useSelector } from "react-redux";

const RightSidebar = ({ settingBar, handleChangeTab, openModal }) => {
  const { defaultValues } = useSelector((state) => state.default);

  return (
    <>
      <div className="main-right">
        <div className="inner">
          <div className="preview-bar">
            <div className="top">
              <span>PREVIEW</span>
              <span>ENV</span>
              <span>
                <Tooltip
                  title="You can configure some values in your app to change based on which environment the app is running in. If unspecified, Development (Dev) values will be used."
                  arrow
                >
                  <Info />
                </Tooltip>
              </span>
            </div>
            <div className="bottom">
              <span className="enviorment">Dev</span>
            </div>
          </div>
          <div className="order-bar">
            <div className="inner">
              <span>
                <PhoneIphone />
              </span>
              <span>Orders</span>
            </div>
          </div>
          <div className="setting-bar">
            <div
              className={` ${
                settingBar === "set-1" ? "bg-hvrActive" : "bg-hvr"
              }`}
              onClick={() => handleChangeTab("set-1")}
            >
              <img src={brush_icon} alt="" />
            </div>
            <div
              className={`set-2 bg-hvr ${
                settingBar === "set-2" ? "bg-hvrActive" : "bg-hvr"
              }`}
              onClick={() => handleChangeTab("set-2")}
            >
              <img src={painticon} alt="" />
            </div>
            <div
              className={`set-3 bg-hvr ${
                settingBar === "set-3" ? "bg-hvrActive" : "bg-hvr"
              }`}
              onClick={() => handleChangeTab("set-3")}
            >
              <img src={database} alt="" />
            </div>
            <div
              className={`set-4  ${
                settingBar === "set-4" ? "bg-hvrActive" : "bg-hvr"
              }`}
              onClick={() => handleChangeTab("set-4")}
            >
              <img src={magic_icon} alt="" />
            </div>
          </div>
          {settingBar === "set-1" && <MainScroll />}
          {settingBar === "set-2" && <SecondTab />}
          {settingBar === "set-3" && (
            <ThirdScroll defaultValues={defaultValues} openModal={openModal} />
          )}
          {settingBar === "set-4" && <FourthTab />}
        </div>
      </div>
    </>
  );
};

export default RightSidebar;
