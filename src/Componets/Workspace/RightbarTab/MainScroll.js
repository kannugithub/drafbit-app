import React, { useState } from "react";
import Switch from "react-switch";
import {
  ContentCopy,
  KeyboardArrowUp,
  KeyboardArrowDown,
  FormatIndentDecrease,
  AlignHorizontalCenter,
  VerticalAlignCenter,
  FormatAlignCenter,
  TextFormat,
  AlignHorizontalLeft,
  AlignHorizontalRight,
  FormatAlignJustify,
  FormatAlignLeft,
} from "@mui/icons-material";
import Accordion from "react-bootstrap/Accordion";

const MainScroll = () => {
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
  const [settingBar, setSettingBar] = useState("set-1");
  const handleChangeTab = (type) => {
    setSettingBar(type);
  };
  return (
    <>
      <div className="main-scroll">
        <div className="scrollable-comp">
          <div className="style-bar">
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>Stylesheet</Accordion.Header>
                <Accordion.Body>
                  <div className="main-select">
                    <div className="left-sec">
                      <select name="select" id="stylesheet">
                        <option>Select or Create New...</option>
                        <option>1</option>
                        <option>2</option>
                      </select>
                    </div>
                    <div className="right-sec">
                      <div className="icns">
                        <span>
                          <ContentCopy />
                        </span>
                        <span>
                          <KeyboardArrowUp />
                        </span>
                        <span>
                          <KeyboardArrowDown />
                        </span>
                      </div>
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>

          <div className="style-bar layout-bar">
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>Layout</Accordion.Header>
                <Accordion.Body>
                  <div className="main-layout">
                    <p>FLEX ITEMS</p>
                    <div className="top-sec">
                      <div className="left-sec">
                        <span className="dir">Direction</span>

                        <div className="img-main">
                          <span>
                            <FormatIndentDecrease className="btm" />
                          </span>
                          <span>
                            <FormatIndentDecrease className="rgt" />
                          </span>
                        </div>
                      </div>
                      <div className="right-sec">
                        <div>
                          <ReverseSwitch />
                        </div>
                        <p>Reverse</p>
                      </div>
                    </div>
                    <div className="align-sec">
                      <div className="lt-sec">
                        <p>Align</p>
                      </div>
                      <div className="rt-sec">
                        <span>
                          <AlignHorizontalCenter className="brd" />
                        </span>
                        <span>
                          <VerticalAlignCenter />
                        </span>
                        <span>
                          <AlignHorizontalCenter className="btm" />
                        </span>
                        <span>
                          <FormatAlignCenter />
                        </span>
                        <span>
                          <TextFormat className="brd1" />
                        </span>
                      </div>
                    </div>

                    <div className="align-sec justify-sec">
                      <div className="lt-sec">
                        <p>Justify</p>
                      </div>
                      <div className="rt-sec">
                        <span>
                          <AlignHorizontalLeft className="brd" />
                        </span>
                        <span>
                          <VerticalAlignCenter />
                        </span>
                        <span>
                          <AlignHorizontalRight />
                        </span>
                        <span>
                          <FormatAlignJustify className="brd2" />
                        </span>
                        <span>
                          <FormatAlignLeft className="brd1" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="main-layout selected-item-sec">
                    <p>Selected ITEM</p>
                    <div className="align-sec">
                      <div className="lt-sec">
                        <p>Align</p>
                      </div>
                      <div className="rt-sec">
                        <span>
                          <AlignHorizontalCenter className="brd" />
                        </span>
                        <span>
                          <VerticalAlignCenter />
                        </span>
                        <span>
                          <AlignHorizontalCenter className="btm" />
                        </span>
                        <span>
                          <FormatAlignCenter />
                        </span>
                        <span>
                          <TextFormat className="brd1" />
                        </span>
                      </div>
                    </div>

                    <div className="align-sec justify-sec">
                      <div className="lt-sec">
                        <p>Flex</p>
                      </div>
                      <div className="rt-sec">
                        <span>1</span>
                      </div>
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

export default MainScroll;
