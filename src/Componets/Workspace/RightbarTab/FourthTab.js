import React, { useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import info_icon from "../../../assets/Icons/info_icon.svg";

const FourthTab = () => {
  const [settingBar, setSettingBar] = useState("set-4");

  const handleChangeTab = (type) => {
    setSettingBar(type);
  };

  return (
    <>
      <div className="fourth-bar">
        <div className="fourth-inner">
          <div className="scroll-fourth">
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>
                  Trigger
                  <img src={info_icon} alt="" />
                  <Accordion defaultActiveKey="0" flush>
                    <Accordion.Item eventKey="0"></Accordion.Item>
                  </Accordion>
                </Accordion.Header>
                <Accordion.Body></Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </div>
    </>
  );
};

export default FourthTab;
