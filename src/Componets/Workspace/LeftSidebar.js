import React, { useEffect, useState } from "react";
import { CleaningServices } from "@mui/icons-material";
import reload_icon from "../../assets/Icons/reload_icon.svg";
import { Link, NavLink } from "react-router-dom";
import { PhoneIphone } from "@mui/icons-material";
import { Replay, AddCircle } from "@mui/icons-material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import mobile_icon from "../../assets/Icons/mobile_icon.svg";
import text_icon from "../../assets/Icons/text_icon.svg";
import electronic_icon from "../../assets/Icons/electronic_icon.svg";
import chipset_icon from "../../assets/Icons/chipset_icon.svg";
import database from "../../assets/Icons/database.svg";
import flash_off_icon from "../../assets/Icons/flash_off_icon.svg";
import eye_preview from "../../assets/Icons/eye_preview.svg";
import option_icon from "../../assets/Icons/option_icon.svg";
import AddScreenPopup from "../../common/DashboardPopup/AddScreenPopup";
import AddComponentPopup from "../../common/DashboardPopup/AddComponentPopup";
import Box from "@mui/material/Box";
import { useSpring, animated } from "@react-spring/web";
import { TransitionProps } from "@mui/material/transitions";
import Collapse from "@mui/material/Collapse";
import { alpha, styled } from "@mui/material/styles";
import { TreeView } from "@mui/x-tree-view/TreeView";
import { TreeItem, treeItemClasses } from "@mui/x-tree-view/TreeItem";
import { useRef } from "react";
import AddcomDropicon from "../../assets/Iconcomponent/AddcomDropicon";
import { useDispatch, useSelector } from "react-redux";
import ViewComponentPopup from "../../common/DashboardPopup/ViewComponentPopup";
import EditableText from "./EditableText";
import {
  setDefaultValues,
  setFolderStructure,
  setSelectedFolder,
  setSelectedScreen,
} from "../../redux/actions/defaultActions";
import InsideViewComponentPopup from "../../common/DashboardPopup/InsidePopup/InsideViewComponentPopup";
import TreeItems from "../../common/MapComponent/TreeItemsLatest";
import TreeItemsLatest from "../../common/MapComponent/TreeItemsLatest";
import ViewFolder from "../../common/AddComponents/ViewFolder";
import ImageView from "../../common/AddComponents/ImageView";
import TreeNode from "../../common/AddComponents/Handle";

const LeftSidebar = () => {
  const dispatch = useDispatch();
  const [addPopup, setAddPopup] = useState(false);
  const [componentPopup, setComponentPopup] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [text, setText] = useState([]);
  const [editText, setEditText] = useState({
    image: "Image",
    text: "Text",
    view: "View",
  });
  const [iconPopup, setIconPopup] = useState(false);
  const [newPopup, setNewPopup] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState();
  const [selectedTextIndex, setSelectedTextIndex] = useState();
  const { addCanvasImage } = useSelector((state) => state.auth);
  const { defaultValues, screenDetails, folderStructure, selectedFolder } =
    useSelector((state) => state.default);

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
  });

  const fakeData = [
    {
      id: 1,
      name: "Root 1",
      children: [
        {
          id: 2,
          name: "Child 1 of Root 1",
          children: [
            {
              id: 4,
              name: "Grandchild 1 of Child 1",
              children: [],
            },
          ],
        },
        {
          id: 3,
          name: "Child 2 of Root 1",
          children: [],
        },
      ],
    },
    {
      id: 5,
      name: "Root 2",
      children: [],
    },
  ];

  const newRef = useRef(HTMLLIElement);

  const openAddScreen = () => {
    setAddPopup(true);
    setComponentPopup(false);
    setIconPopup(false);
  };

  const openComponentScreen = () => {
    setComponentPopup(true);
    setAddPopup(false);
    setIconPopup(false);
  };

  const openIconPopup = (index) => {
    setIconPopup(true);
    setAddPopup(false);
    setComponentPopup(false);
    setSelectedImageIndex(index);
    setSelectedTextIndex(index);
  };

  const handleAddScreen = () => {
    dispatch(
      setDefaultValues({
        ...defaultValues,
        screenList: [
          ...defaultValues.screenList,
          { id: Math.random(), title: defaultValues?.name },
        ],
      })
    );
    setAddPopup(false);
  };

  const titleChangeHandler = (e) => {
    dispatch(
      setDefaultValues({ ...defaultValues, [e.target.name]: e.target.value })
    );
  };

  const closeModelPopup = () => {
    setAddPopup(false);
  };
  const closeModalComponent = () => setComponentPopup(false);
  const handleMouseEnter = (index) => setHoveredItem(index);
  const handleMouseLeave = () => setHoveredItem(null);
  // const handleBlur = () => setEditing(false);
  const handleChange = (e) => setText(e.target.innerText);
  const closeIconModelPopup = () => setIconPopup(false);
  const closeModeInsidelPopup = () => {
    setNewPopup(false);
    setIconPopup(false);
  };

  const openNewPopup = () => {
    setNewPopup(true);
  };
  const handleTabClick = (screen) => {
    dispatch(setSelectedScreen(screen));
  };

  function TransitionComponent(TransitionProps) {
    const style = useSpring({
      to: {
        opacity: TransitionProps.in ? 1 : 0,
        transform: `translate3d(${TransitionProps.in ? 0 : 20}px,0,0)`,
      },
    });

    return (
      <animated.div style={style}>
        <Collapse {...TransitionProps} />
      </animated.div>
    );
  }

  const CustomTreeItem = React.forwardRef((TreeItemProps) => (
    <TreeItem
      {...TreeItemProps}
      TransitionComponent={TransitionComponent}
      ref={newRef}
    />
  ));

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

  const handleDuplicateText = (dataType, index) => {
    if (dataType === "text") {
      const newImageValue = defaultValues?.textValue;
      const selectedTextItem = newImageValue[index];
      // const duplicatedText = { ...selectedTextItem, canvas_text: "" };

      let list = [...newImageValue];
      list.splice(index + 1, 0, selectedTextItem);

      dispatch(
        setDefaultValues({
          ...defaultValues,
          textValue: list,
        })
      );
    } else if (dataType === "image") {
      const newImageValue = defaultValues?.imgValue;
      const selectedImageItem = newImageValue[index];
      // const duplicatedImage = { ...selectedImageItem, canvas_text: "" };

      let list = [...newImageValue];
      list.splice(index + 1, 0, selectedImageItem);

      dispatch(
        setDefaultValues({
          ...defaultValues,
          imgValue: list,
        })
      );
    }
  };

  const handleDeleteText = (dataType, index) => {
    if (dataType === "text") {
      const newImageValue = defaultValues?.textValue;

      let list = [...newImageValue];
      list.splice(selectedTextIndex, 1);

      dispatch(
        setDefaultValues({
          ...defaultValues,
          textValue: list,
        })
      );
    } else if (dataType === "image") {
      const newImageValue = defaultValues?.imgValue;

      let list = [...newImageValue];
      list.splice(selectedImageIndex, 1);

      dispatch(
        setDefaultValues({
          ...defaultValues,
          imgValue: list,
        })
      );
    }
  };

  const editTextHandleChange = (e) => {
    setEditText({ ...editText, [e.target.name]: e.target.value });
  };

  const setSelectedComponent = (type, index) => {
    dispatch(
      setDefaultValues({
        ...defaultValues,
        selectedComponent: type,
        selectedComponentValue: index,
      })
    );
  };

  const handleItemClick = (folder, index) => {
    dispatch(setSelectedFolder(folder));
  };

  console.log(folderStructure);

  const renderNode = (node, parentId) => {
    const nodeId = parentId;

    return (
      <StyledTreeItem
        key={nodeId}
        nodeId={nodeId}
        label={renderLabel(node)}
        onClick={() => handleItemClick(node)}
      >
        {renderChildren(node, nodeId)}
      </StyledTreeItem>
    );
  };

  // const renderChildren = (node, parentId) => {
  //   const children = [];
  //   for (const key in node) {
  //     children.push(...node?.map((child) => renderNode(child, parentId)));
  //   }

  //   return children;
  // };

  const renderChildren = (node, parentId) => {
    const children = [];
    // node?.children?.forEach((child) => {
    //   children.push(renderNode(child, parentId));
    // });
    return children;
  };

  const renderTree = (nodes, index) => (
    <StyledTreeItem
      key={index}
      nodeId={index}
      onClick={() => handleItemClick(nodes)}
      label={nodes?.name}
    >
      {nodes?.children?.map((data, index) => renderTree(data))}
    </StyledTreeItem>
  );

  const renderLabel = (node) => {
    return (
      <span onChange={handleChange}>
        <span className="bits_title">
          <span className="bits_title2">
            <img src={chipset_icon} alt="" />
            <EditableText
              init={node?.name}
              name="view"
              editTextHandleChange={editTextHandleChange}
            />
          </span>
        </span>
      </span>
    );
  };

  function RecursiveTreeView(data) {
    const renderTree = (nodes, index) => (
      <StyledTreeItem key={index} nodeId={index} label={nodes.name}>
        {Array.isArray(nodes.children)
          ? nodes.children.map((node) => renderTree(node))
          : null}
      </StyledTreeItem>
    );

    return (
      <TreeView
        defaultCollapseIcon={<span>-</span>}
        defaultExpandIcon={<span>+</span>}
      >
        {renderTree(data)}
      </TreeView>
    );
  }

  return (
    <>
      <div className="main-leftbar">
        <div className="inner">
          <div className="screen-sec">
            <div className="inner">
              <div className="title">
                <p>Screen{`(${defaultValues?.screenList?.length})`}</p>
              </div>

              <div className="icn">
                <div>
                  <span>
                    <Replay />
                  </span>
                  <span onClick={openAddScreen}>
                    <AddCircle />
                  </span>
                </div>
                {addPopup && (
                  <div className="popupDiv">
                    <AddScreenPopup
                      closeModelPopup={closeModelPopup}
                      titleChangeHandler={titleChangeHandler}
                      handleAddScreen={handleAddScreen}
                      defaultValues={defaultValues}
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="list-sec">
              {defaultValues?.screenList?.length === 0 ? null : (
                <ul className="nav-list">
                  {defaultValues?.screenList?.map((screen, index) => (
                    <li
                      key={index}
                      className={
                        screen.id === screenDetails?.id
                          ? "active_link"
                          : "no_active_link"
                      }
                      onClick={() => handleTabClick(screen)}
                    >
                      {screen.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="screen-sec">
            <div className="inner">
              <div className="title">
                <p>Components</p>
              </div>

              <div className="icn">
                <div>
                  <span>
                    <Replay />
                  </span>
                  <span onClick={openComponentScreen}>
                    <AddCircle />
                  </span>
                </div>

                {componentPopup && (
                  <div className="popupDiv">
                    <AddComponentPopup
                      closeModalComponent={closeModalComponent}
                      titleChangeHandler={titleChangeHandler}
                      handleAddScreen={handleAddScreen}
                    />
                  </div>
                )}
              </div>
            </div>

            {folderStructure &&
              Array.isArray(folderStructure) &&
              folderStructure.map((rootFolder, index) => (
                <ViewFolder
                  key={index}
                  rootFolder={rootFolder}
                  onItemClick={handleItemClick}
                />
              ))}

            {/* <div className="hhhhhhh">
              <RecursiveTreeView data={folderStructure.children} />
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default LeftSidebar;

{
  /* <Box sx={{ minHeight: 270, flexGrow: 1, maxWidth: 300 }}>
                  <div>
                    {/* <TreeView
                      aria-label="customized"
                      defaultExpanded={["1"]}
                      defaultCollapseIcon={<ArrowDropDownIcon />}
                      defaultExpandIcon={<ArrowDropDownIcon />}
                      sx={{ overflowX: "hidden" }}
                    >
                      <div className="hover_box">
                        <div
                          onMouseEnter={() => handleMouseEnter(0)}
                          onMouseLeave={handleMouseLeave}
                          className="mouseEvnt"
                        >
                          <span className="ebits_title2ye_option_flex">
                            <span>
                              <img src={mobile_icon} alt="" />
                              {screenDetails?.title}
                            </span>
                          </span>
                        </div>
                      </div>
                      {renderChildren(folderStructure.children, "1")}
                      {selectedFolder && (
                        <div>
                          <ImageView view={selectedFolder} />
                        </div>
                      )}
                      {folderStructure.map((rootFolder, index) => (
                        <ViewFolder
                          key={index}
                          folder={rootFolder}
                          onItemClick={handleItemClick}
                        />
                      ))}
                    </TreeView> */
}

{
  /* <TreeView
                      defaultCollapseIcon={<ArrowDropDownIcon />}
                      defaultExpandIcon={<ArrowDropDownIcon />}
                    >
                      <StyledTreeItem
                        nodeId="1"
                        label={
                          <span onChange={handleChange}>
                            <span className="bits_title">
                              <span className="bits_title2">
                                <img src={chipset_icon} alt="" />
                                <EditableText
                                  init={editText.view}
                                  name="view"
                                  editTextHandleChange={editTextHandleChange}
                                />
                              </span>
                            </span>
                          </span>
                        }
                      />
                      {renderChildren(folderStructure)}
                    </TreeView> */
}

//   </div>
// </Box>

{
  /* <div className="orders-sec">
<div className="orders-list"></div>

{/* <TreeNode
  node={folderStructure}
  handleItemClick={handleItemClick}
/> */
}
// </div> */}
