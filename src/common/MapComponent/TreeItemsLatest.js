import React, { useRef } from "react";
import { useSpring, animated } from "@react-spring/web";
import { Collapse } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { TreeView } from "@mui/x-tree-view/TreeView";
import { TreeItem, treeItemClasses } from "@mui/x-tree-view/TreeItem";

const TreeItemsLatest = ({
  node,
  defaultValues,
  editText,
  editTextHandleChange,
  setSelectedComponent,
  openIconPopup,
  eye_preview,
  option_icon,
  text_icon,
  EditableText,
  selectedType,
}) => {
  const newRef = useRef(null); // Corrected the useRef initialization

  console.log(node);

  // Animation transition component
  const TransitionComponent = (TransitionProps) => {
    const style = useSpring({
      to: {
        opacity: TransitionProps.in ? 1 : 0,
        transform: `translate3d(${TransitionProps.in ? 0 : 20}px, 0, 0)`,
      },
    });

    return (
      <animated.div style={style}>
        <Collapse {...TransitionProps} />
      </animated.div>
    );
  };

  // Custom TreeItem component with animation transition
  const CustomTreeItem = React.forwardRef((TreeItemProps, ref) => (
    <TreeItem
      {...TreeItemProps}
      TransitionComponent={TransitionComponent}
      ref={newRef}
    />
  ));

  // Styling for the TreeItem component
  const StyledTreeItem = styled(CustomTreeItem)(({ theme }) => ({
    [`& .${treeItemClasses.iconContainer}`]: {
      "& .close": {
        opacity: 0.3,
      },
    },
    [`& .${treeItemClasses.group}`]: {
      marginLeft: 15,
      paddingLeft: 18,
      borderLeft: `1px dashed ${alpha(theme.palette.text.primary, 0.4)}`,
    },
  }));

  return (
    <>
      <StyledTreeItem
        onClick={() => setSelectedComponent(selectedType, node?.id)}
        nodeId={node?.type}
        label={
          <span className="bits_title">
            <span className="bits_title2">
              <img src={text_icon} alt="" />
              <EditableText
                init={node?.type}
                name={node.id}
                editTextHandleChange={editTextHandleChange}
              />
            </span>
            <span
              className="hoverIcons"
              onClick={() => openIconPopup(node?.id)}
            >
              <>
                <img src={option_icon} alt="" />
                <img src={eye_preview} alt="" />
              </>
            </span>
          </span>
        }
      >
        {/* Render child nodes recursively */}
        {node?.children?.map((childNode) => (
          <TreeItemsLatest
            key={childNode.id}
            node={childNode}
            defaultValues={defaultValues}
            editText={editText}
            editTextHandleChange={editTextHandleChange}
            setSelectedComponent={setSelectedComponent}
            openIconPopup={openIconPopup}
            eye_preview={eye_preview}
            option_icon={option_icon}
            text_icon={text_icon}
            EditableText={EditableText}
            selectedType={
              childNode?.type === "img"
                ? "img"
                : childNode?.type === "text"
                ? "text"
                : childNode?.type === "view"
                ? "view"
                : null
            } // Pass the selectedType dynamically
          />
        ))}
      </StyledTreeItem>
    </>
  );
};

export default TreeItemsLatest;
