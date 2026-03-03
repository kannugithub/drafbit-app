import React, { useRef } from "react";
import ImageSvg from "../svgComponents/ImageSvg";

const ImageView = ({ view, onAddImage }) => {
  const fileInputRef = useRef(null);

  return (
    <div>
      <div className="comp_box" onClick={() => onAddImage(view)}>
        <ImageSvg />
        <input
          type="file"
          ref={fileInputRef}
          hidden
          accept="image/*"
          name="image_add"
        />

        <h5 className="comp_name">Image</h5>
      </div>
    </div>
  );
};

export default ImageView;
