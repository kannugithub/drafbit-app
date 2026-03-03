import React, { useEffect, useRef, useState } from "react";
import CrossSvg from "../../svgComponents/CrossSvg";
import Breakdownicon from "../../svgComponents/Breakdownicon";

const InsideViewComponentPopup = ({ setNewPopup, closeModeInsidelPopup }) => {
  return (
    <div className="popupDiv">
      <div className="wrapperpopup">
        <div className="arrow_sec">
          <Breakdownicon />
        </div>

        <div className="head_section">
          <h6> Custom Block</h6>
          <p> save this element and its children as a custom block</p>

          <div className="">
            <input type="text" placeholder="Type a name ...." />
          </div>

          <div className="save_cancal_flex">
            <button
              className="cancal-btn"
              onClick={() => closeModeInsidelPopup()}
            >
              cancel
            </button>

            <button className="save-btn">save</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsideViewComponentPopup;
