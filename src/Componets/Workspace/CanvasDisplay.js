import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Draggable from "react-draggable";
import demoImg from "../../assets/Image/placeholder_img.svg";
import { setDefaultValues } from "../../redux/actions/defaultActions";

const CanvasDisplay = ({
  screen,
  setSettingBar,
  uploadMyImage,
  selectedPercentage,
}) => {
  const dispatch = useDispatch();
  const { addCanvasImage } = useSelector((state) => state.auth);
  const { defaultValues, screenDetails } = useSelector(
    (state) => state.default
  );
  const [screenSize, setScreenSize] = useState(100);

  useEffect(() => {
    if (addCanvasImage) {
      dispatch(
        setDefaultValues({
          ...defaultValues,
          imgValue: addCanvasImage?.imgValue,
          textValue: addCanvasImage?.textValue,
          viewValue: addCanvasImage?.viewValue,
        })
      );
    }
  }, [addCanvasImage]);

  useEffect(() => {
    if (addCanvasImage && screen) {
      const canvas = document.getElementById("canvas-container");

      if (canvas) {
        canvas.style.width = `${390 * (selectedPercentage / 100)}px`;
        canvas.style.height = `${750 * (selectedPercentage / 100)}px`;
      }
    }
  }, [addCanvasImage, screen, selectedPercentage]);

  const uploadImghandler = (index) => {
    setSettingBar("set-3");
    dispatch(
      setDefaultValues({
        ...defaultValues,
        image: true,
        canvaText: false,
        imgIndex: index,
        selectedComponent: "image",
        selectedComponentValue: index,
      })
    );
  };
  const uploadTexthandler = (_, index) => {
    setSettingBar("set-3");
    dispatch(
      setDefaultValues({
        ...defaultValues,
        canvas_text: _?.canvas_text,
        canvasValue: index,
        canvaText: true,
        image: false,
        selectedComponent: "text",
        selectedComponentValue: index,
      })
    );
  };

  const onInputChange = (e, index) => {
    const { value, name } = e.target;
    const textValue = defaultValues?.textValue;
    const list = [...textValue];
    list[index][name] = value;
    dispatch(
      setDefaultValues({
        ...defaultValues,
        textValue: list,
        canvas_text: value,
      })
    );
  };

  const viewBlockHandler = (e, index) => {
    dispatch(
      setDefaultValues({
        ...defaultValues,
        viewBlockIndex: index,
        selectedComponent: "view",
        selectedComponentValue: index,
      })
    );
  };

  const containerStyle = {
    transform: `scale(${selectedPercentage / 100})`,
  };

  const textContainerStyle = {
    fontSize: `${10 + screenSize / 10}px`,
  };

  return (
    <div className="canvas">
      {screenDetails && (
        <div className="inner">
          <p style={containerStyle}>{screenDetails?.title}</p>
          <div
            id="canvas-container"
            className="canvas-container"
            style={containerStyle}
          >
            <div className="inner_canvas">
              {defaultValues?.imgValue?.map((_, index) => (
                <Draggable key={index}>
                  <img
                    src={_?.image ? _?.image : demoImg}
                    alt={`img-${index + 1}`}
                    className={
                      defaultValues?.selectedComponent == "image" &&
                      defaultValues?.selectedComponentValue == index
                        ? "selectBits_img"
                        : "img_block"
                    }
                    // style={contentStyle}
                    onClick={() => uploadImghandler(index)}
                  />
                </Draggable>
              ))}
              <div style={textContainerStyle}>
                {defaultValues?.textValue?.map((_, index) => (
                  <Draggable key={index}>
                    <textarea
                      className={
                        defaultValues?.selectedComponent == "text" &&
                        defaultValues?.selectedComponentValue == index
                          ? "selectInput-box"
                          : "input-box"
                      }
                      name="canvas_text"
                      placeholder={`Click me to edit ${index + 1}`}
                      onChange={(e) => onInputChange(e, index)}
                      value={_?.canvas_text}
                      onClick={() => uploadTexthandler(_, index)}
                    />
                  </Draggable>
                ))}
              </div>
              {defaultValues?.viewValue?.map((_, index) => (
                <Draggable key={index}>
                  <div
                    className="bits_div"
                    onClick={(e) => viewBlockHandler(e, index)}
                  >
                    <div
                      className={
                        defaultValues?.selectedComponent == "view" &&
                        defaultValues?.selectedComponentValue == index
                          ? "selectView_comp"
                          : "view_comp"
                      }
                      accordion
                    >
                      {index + 1}
                    </div>
                  </div>
                </Draggable>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CanvasDisplay;
