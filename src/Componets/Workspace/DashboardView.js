import React, { useState } from "react";
import Header from "./Header";
import LeftSidebar from "./LeftSidebar";
import RightSidebar from "./RightSidebar";
import CanvasDisplay from "./CanvasDisplay";
import PortraitSvg from "../../common/svgComponents/PortraitSvg";
import LandscapeViewSvg from "../../common/svgComponents/LandscapeViewSvg";
import DownArrowSvg from "../../common/svgComponents/DownArrowSvg";
import { setDefaultValues } from "../../redux/actions/defaultActions";
import { useDispatch, useSelector } from "react-redux";

const DashboardView = () => {
  const dispatch = useDispatch();
  const [settingBar, setSettingBar] = useState("set-1");
  const [modalOpen, setModalOpen] = useState(false);
  const [uploadMyImage, setuploadMyImage] = useState();
  const [selectedPercentage, setSelectedPercentage] = useState(100);
  const { defaultValues, screenDetails } = useSelector(
    (state) => state.default
  );

  const openModal = (val) => {
    setuploadMyImage(val);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleChangeTab = (type) => {
    setSettingBar(type);
  };

  const uploadThisImageHandler = (data) => {
    setModalOpen(false);
    if (uploadMyImage == "upImg") {
      const imgValue = defaultValues?.imgValue;
      let list = [...imgValue];
      list[defaultValues?.imgIndex].image = data?.src;
      dispatch(setDefaultValues({ ...defaultValues, imgValue: list }));
    }
  };

  const handlePercentageChange = (e) => {
    setSelectedPercentage(Number(e.target.value));
  };
  const percentageOptions = [50, 75, 100, 125];

  return (
    <>
      <Header
        openModal={openModal}
        closeModal={closeModal}
        modalOpen={modalOpen}
        uploadThisImageHandler={uploadThisImageHandler}
        handlePercentageChange={handlePercentageChange}
      />
      <div className="main-dash">
        <div className="left-sec">
          <LeftSidebar />
        </div>
        <div className="mid-sec">
          <div className="top_screen_sec">
            <div className="inner">
              <div className="main_screen">
                <p>iphone 12 (390 X 844)</p>
                <DownArrowSvg />
              </div>
              <div className="view_sec">
                <div className="portrait_view">
                  <PortraitSvg />
                </div>
                <div className="landscape_view">
                  <LandscapeViewSvg />
                </div>
              </div>
              <div className="screen_percentage_sec">
                <div className="percentage">
                  {/* <span>100%</span> */}
                  <select
                    value={selectedPercentage}
                    onChange={handlePercentageChange}
                  >
                    {percentageOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}%
                      </option>
                    ))}
                  </select>
                  {/* <DownArrowSvg /> */}
                </div>
              </div>
            </div>
          </div>

          <CanvasDisplay
            setSettingBar={setSettingBar}
            uploadMyImage={uploadMyImage}
            selectedPercentage={selectedPercentage}
          />
        </div>
        <div className="right-sec">
          <RightSidebar
            handleChangeTab={handleChangeTab}
            settingBar={settingBar}
            setSettingBar={setSettingBar}
            openModal={openModal}
          />
        </div>
      </div>
    </>
  );
};

export default DashboardView;
