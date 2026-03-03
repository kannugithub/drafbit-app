import React, { useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import info_icon from "../../../assets/Icons/info_icon.svg";
import Select from "react-select";
import Switch from "react-switch";

const SecondTab = () => {
  const ReverseSwitch = () => {
    const [checked, setChecked] = useState(false);
    const handleChange = (newChecked) => {
      setChecked(newChecked);
    };

    return (
      <label>
        <Switch onChange={handleChange} checked={checked} />
      </label>
    );
  };
  const [settingBar, setSettingBar] = useState("set-2");
  const handleChangeTab = (type) => {
    setSettingBar(type);
  };
  const styleWidth = {
    control: (styles) => ({
      ...styles,
      backgroundColor: "#283249",
      borderradius: "5px",
      width: "148px",
      height: " 36px",
      border: "none",
      color: "white",
    }),
  };
  const options = [
    { value: "Flashlist", label: "Flashlist" },
    { value: "Flashlist", label: "Flashlist" },
    { value: "Flashlist", label: "Flashlist" },
  ];
  return (
    <>
      <div className="Sec-bar">
        <div className="sec-inner">
          <div className="scroll-sec">
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>Basic</Accordion.Header>
                <Accordion.Body>
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p>Component Name</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <Select
                      options={options}
                      isMulti
                      name="colors"
                      className="basic-multi-select"
                      classNamePrefix="select"
                      styles={styleWidth}
                    />
                  </div>
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p>Est. Item Size</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <Select
                      options={options}
                      isMulti
                      name="colors"
                      className="basic-multi-select"
                      classNamePrefix="select"
                      styles={styleWidth}
                    />
                  </div>
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p>Horizontal</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <div className="toggle-btn">
                      <ReverseSwitch />
                    </div>
                  </div>
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p>Inverted</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <div className="toggle-btn">
                      <ReverseSwitch />
                    </div>
                  </div>
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p>Number od Colu...</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <Select
                      options={options}
                      isMulti
                      name="colors"
                      className="basic-multi-select"
                      classNamePrefix="select"
                      styles={styleWidth}
                    />
                  </div>{" "}
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p> Initial Num To R..</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <Select
                      options={options}
                      isMulti
                      name="colors"
                      className="basic-multi-select"
                      classNamePrefix="select"
                      styles={styleWidth}
                    />
                  </div>{" "}
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p>End Reached Th..</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <Select
                      options={options}
                      isMulti
                      name="colors"
                      className="basic-multi-select"
                      classNamePrefix="select"
                      styles={styleWidth}
                    />
                  </div>{" "}
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p>Refreshing Color</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <Select
                      options={options}
                      isMulti
                      name="colors"
                      className="basic-multi-select"
                      classNamePrefix="select"
                      styles={styleWidth}
                    />
                  </div>
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p>Horizontal</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <div className="toggle-btn">
                      <ReverseSwitch />
                    </div>
                  </div>{" "}
                  <div className="comp-1">
                    <div className="flex-p-img">
                      <p>Horizontal</p>
                      <img src={info_icon} alt="" />
                    </div>
                    <div className="toggle-btn">
                      <ReverseSwitch />
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </div>
    </>
  );
};

export default SecondTab;
