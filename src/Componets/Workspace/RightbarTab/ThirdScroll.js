import React, { useState } from "react";
import Switch from "react-switch";
import Accordion from "react-bootstrap/Accordion";
import icon1 from "../../../assets/Icons/icon1.svg";
import info_icon from "../../../assets/Icons/info_icon.svg";
import APIicon from "../../../assets/Image/APIicon.png";
import reload_icon from "../../../assets/Icons/reload_icon.svg";
import Select from "react-select";
import { useDispatch, useSelector } from "react-redux";
import { setDefaultValues } from "../../../redux/actions/defaultActions";

const ThirdScroll = ({ defaultValues, openModal }) => {
  const dispatch = useDispatch();

  const options = [
    { value: "chocolate", label: "Chocolate" },
    { value: "strawberry", label: "Strawberry" },
    { value: "vanilla", label: "Vanilla" },
  ];

  const [settingBar, setSettingBar] = useState("set-3");
  const handleChangeTab = (type) => {
    setSettingBar(type);
  };

  const colourStyles = {
    control: (styles) => ({
      ...styles,
      backgroundColor: "#283249",
      borderradius: "5px",
      width: "196px",
      height: " 36px",
      border: "none",
      color: "white",
    }),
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

  const onInputChange = (e) => {
    const { name, value } = e.target;
    const textValue = defaultValues?.textValue;
    let list = [...textValue];
    list[defaultValues?.canvasValue][name] = value;
    dispatch(
      setDefaultValues({
        ...defaultValues,
        canvas_text: value,
        textValue: list,
      })
    );
  };

  return (
    <>
      <div className="third-scroll">
        <div className="scrollable-inner">
          {defaultValues?.canvaText && (
            <div className="input-bar">
              <Accordion defaultActiveKey="0" flush>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Input Text</Accordion.Header>
                  <Accordion.Body>
                    <>
                      <textarea
                        className="input-area"
                        name="canvas_text"
                        rows="2"
                        cols={36}
                        placeholder=" "
                        value={defaultValues?.canvas_text}
                        onChange={(e) => onInputChange(e)}
                      ></textarea>

                      <p>
                        This input supports static text or data & variables
                        through the use of brackets, ie . For example, you could
                        use "Hello" or "https://reddit.com/r/ "
                      </p>
                    </>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>
          )}

          {/* <div className="data-bar">
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>Role</Accordion.Header>
                <Accordion.Body>
                  <div className="main-content">
                    <div className="flex-select">
                      <h6>Role</h6>
                      <div className="select_con">
                        <select name="select" id="stylesheet">
                          <option>data</option>
                          <option>1</option>
                          <option>2</option>
                        </select>
                      </div>
                    </div>
                    <p>
                      This Component will be rendered when data has been
                      succesfullty returned from the endpoint
                    </p>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div> */}
          {defaultValues?.image && (
            <div className="data-bar setup-bar">
              <Accordion defaultActiveKey="0" flush>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>
                    Setup <img src={info_icon} alt="" />
                  </Accordion.Header>
                  <Accordion.Body>
                    <div className="main-flex">
                      <div className="first-box">
                        <div className="type-flex">
                          <img src={icon1} alt="" />
                          <p>Source Type</p>
                        </div>
                        <div className="slt-1">
                          <select name="select" id="stylesheet">
                            <option>Static</option>
                            <option>Remote...</option>
                            <option>Data</option>
                          </select>
                        </div>
                      </div>
                      <div className="sec-box">
                        <p>Source </p>
                        {/* <div className="slt-2">
                          <select name="select" id="stylesheet">
                            <option>Static</option>
                            <option>Remote...</option>
                            <option>Data</option>
                          </select>
                        </div> */}
                        <div
                          className="img_source"
                          onClick={() => openModal("upImg")}
                        >
                          Upload Image
                        </div>
                      </div>

                      {/* <div className="top-data">
           <div className="img-h5-flex">
             <img src={icon1} alt="" />
             <p>Data</p>
           </div>
           <Select
             options={options}
             isMulti
             name="colors"
             className="basic-multi-select"
             classNamePrefix="select"
             styles={colourStyles}
           />
         </div>

         <div className="mid-data">
           <p>Transform</p>
           <Select
             options={options}
             isMulti
             name="colors"
             className="basic-multi-select"
             classNamePrefix="select"
             styles={colourStyles}
           />
         </div>

         <div className="lower-data">
           <div className="info-h5-flex">
             <p>Item Unique Key</p>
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

         <div className="Service-bar">
           <div className="icon-h5-flex">
             <img src={icon1} alt="" />
             <p>Service</p>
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
         <div className="endpoint-bar">
           <div className="icon-h5-flex">
             <img src={icon1} alt="" />
             <p>Endpoint</p>
           </div>
           <Select
             options={options}
             isMulti
             name="colors"
             className="basic-multi-select"
             classNamePrefix="select"
             styles={styleWidth}
           />
         </div> */}
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>
          )}

          {/* <div className="display-bar">
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>
                  Conditional Display
                  <img src={info_icon} alt="" />
                </Accordion.Header>
                <Accordion.Body>
                  <div className="slt1">
                    <p>Value</p>
                    <Select
                      options={options}
                      isMulti
                      name="colors"
                      className="basic-multi-select"
                      classNamePrefix="select"
                      styles={colourStyles}
                    />
                  </div>

                  <div className="slt2">
                    <p>Operator</p>
                    <Select
                      options={options}
                      isMulti
                      name="colors"
                      className="basic-multi-select"
                      classNamePrefix="select"
                      styles={styleWidth}
                    />
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>

          <div className="Configuration-bar">
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>
                  Configuration
                  <img src={info_icon} alt="" />
                </Accordion.Header>
                <Accordion.Body>
                  <h6>DATA REFETCHING</h6>
                  <div className="slt-para-flex">
                    <p>Poll Interval (ms)</p>
                    <Select
                      options={options}
                      isMulti
                      name="colors"
                      className="basic-multi-select"
                      classNamePrefix="select"
                      styles={styleWidth}
                    />
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
          <div className="Preview-bar">
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>
                  Preview <img src={info_icon} alt="" />
                  <img src={reload_icon} alt="" className="reload-mrg" />
                </Accordion.Header>
                <Accordion.Body>
                  <img src={APIicon} alt="" />
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default ThirdScroll;
