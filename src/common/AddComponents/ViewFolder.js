import React from "react";
import ViewSvg from "../svgComponents/ViewSvg";

const ViewFolder = ({ rootFolder, onItemClick, index }) => {
  return (
    <div>
      <div>
        {rootFolder.children && rootFolder.children.length > 0 && (
          <div style={{ marginLeft: "20px" }}>
            {rootFolder.children.map((child, index) => (
              <div key={child.name}>
                <h1 onClick={() => onItemClick(child)}>{child.name}</h1>
                <ViewFolder
                  key={child.name}
                  rootFolder={child}
                  onItemClick={onItemClick}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewFolder;
