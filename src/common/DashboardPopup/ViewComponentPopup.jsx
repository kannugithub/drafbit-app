import React, { useEffect, useRef, useState } from "react";
import CrossSvg from "../svgComponents/CrossSvg";
import Breakdownicon from "../svgComponents/Breakdownicon";
import SaveIcon from "@mui/icons-material/Save";
import DifferenceIcon from "@mui/icons-material/Difference";
import DeleteIcon from "@mui/icons-material/Delete";
import InsideViewComponentPopup from "./InsidePopup/InsideViewComponentPopup";

const ViewComponentPopup = ({
  handleDuplicateText,
  handleDeleteText,
  openNewPopup,
  selectedComponentType,
  closeIconModelPopup,
  index,
}) => {
  const ref = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!ref.current.contains(event.target)) {
        closeIconModelPopup();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeIconModelPopup, ref]);

  return (
    <>
      <div className="popupDashboardWrapper" ref={ref}>
        <div className="head_contain">
          <Breakdownicon />
        </div>

        <div className="sec-contain">
          <div className="save-icon" onClick={openNewPopup}>
            <SaveIcon />
            <div>
              <p>Save Custom Block</p>
            </div>
          </div>

          <div
            className="dup-icon"
            onClick={() => handleDuplicateText(selectedComponentType, index)}
          >
            <DifferenceIcon />
            <p>Duplicate</p>
          </div>

          <div
            className="delete-icon"
            onClick={() => handleDeleteText(selectedComponentType, index)}
          >
            <DeleteIcon />
            <p>Delete</p>
          </div>
        </div>

        {/* Display the duplicated text */}
      </div>
    </>
  );
};

export default ViewComponentPopup;
