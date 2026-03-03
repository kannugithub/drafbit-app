// TreeNode.js
import React from "react";

const TreeNode = ({ node, handleItemClick }) => {
  return (
    <div style={{ color: "white", cursor: "pointer" }}>
      {node.name}
      {node?.children?.map((child, index) => (
        <div key={index} onClick={() => handleItemClick(child, index)}>
          <TreeNode node={child} />
        </div>
      ))}
    </div>
  );
};

export default TreeNode;
