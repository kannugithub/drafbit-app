import React, { useEffect, useRef, useState } from "react";
import CrossSvg from "../svgComponents/CrossSvg";
import DeleteConfirmationPopup from "./DeleteConfirmationPopup";
import DownArrowSvg from "../svgComponents/DownArrowSvg";
import InfoSvg from "../svgComponents/InfoSvg";
import ClipSvg from "../svgComponents/ClipSvg";
import DeleteSvg from "../svgComponents/DeleteSvg";
import ViewSvg from "../svgComponents/ViewSvg";
import TextSvg from "../svgComponents/TextSvg";
import ImageSvg from "../svgComponents/ImageSvg";
import uploadimg from "../../assets/Image/uploadimg2.svg";
import text_icon from "../../assets/Image/text_icon.svg";
import { useDispatch, useSelector } from "react-redux";
import { canvasData } from "../../redux/actions/authActions";
import {
  setDefaultValues,
  setFolderStructure,
  setSelectedFolder,
} from "../../redux/actions/defaultActions";
import ImageView from "../AddComponents/ImageView";
import ViewFolder from "../AddComponents/ViewFolder";

const AddComponentPopup = ({ closeModalComponent }) => {
  const dispatch = useDispatch();
  const [showBits, setShowBits] = useState(true);
  const [showBlocks, setShowBlocks] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const { defaultValues, folderStructure, selectedFolder } = useSelector(
    (state) => state.default
  );
  const fileInputRef = useRef(null);

  const openBlocks = () => {
    setShowBits(false);
    setShowBlocks(true);
  };
  const openBits = () => {
    setShowBlocks(false);
    setShowBits(true);
  };

  const openModal = () => {
    setDeleteConfirmationModal(true);
  };

  const closeModal = () => {
    setDeleteConfirmationModal(false);
  };

  // const handleImageUpload = (dataType) => {
  //   if (dataType === "img") {
  //     dispatch(
  //       setDefaultValues({
  //         ...defaultValues,
  //         imgValue: [...defaultValues.imgValue, { image: "" }],
  //       })
  //     );
  //   } else if (dataType === "text") {
  //     dispatch(
  //       setDefaultValues({
  //         ...defaultValues,
  //         textValue: [...defaultValues.textValue, { canvas_text: "" }],
  //       })
  //     );
  //   } else if (dataType === "view") {
  //     dispatch(
  //       setDefaultValues({
  //         ...defaultValues,
  //         viewValue: [...defaultValues.viewValue, { viewBlock: "" }],
  //       })
  //     );
  //   }
  // };

  // const TextView = ({ view, onAddText }) => {
  //   return (
  //     <div>
  //       <div>{view.name}</div>
  //       <button onClick={() => onAddText(view)}>Add Text</button>
  //     </div>
  //   );
  // };

  // const FolderStructureApp = () => {

  // const handleItemClick = (folder) => {
  //   setSelectedFolder(folder);
  // };

  // const handleCreateView = () => {
  //   const selected = selectedFolder.children;
  //   let list = [...selected];
  //   if (selected) {
  //     const newView = {
  //       name: "View",
  //       children: [],
  //     };
  //     list.push(newView);
  //     dispatch(setFolderStructure([...folderStructure]));
  //   }
  // };
  // const handleCreateView = () => {
  //   const selected = selectedFolder.children;
  //   if (Array.isArray(selected)) {
  //     const newView = {
  //       name: "View",
  //       children: [],
  //     };

  //     const updatedChildren = [...selected, newView];

  //     const updatedSelectedFolder = {
  //       ...selectedFolder,
  //       children: updatedChildren,
  //     };

  //     dispatch(setSelectedFolder(updatedSelectedFolder));
  //     dispatch(setFolderStructure(updatedSelectedFolder));
  //   }
  // };

  // const handleCreateView = () => {
  //   if (selectedFolder) {
  //     selectedFolder.children = selectedFolder.children || [];
  //     folderStructure.children = folderStructure.children || [];
  //     const newView = {
  //       name: `View ${selectedFolder?.children?.length + 2}`,
  //       children: [],
  //     };
  //     const updatedSelectedFolder = {
  //       ...selectedFolder.children,
  //       children: [...selectedFolder.children, newView],
  //     };
  //     const updatedSelectedFolder2 = {
  //       ...folderStructure,
  //       children: [...folderStructure.children, newView],
  //     };
  //     dispatch(setSelectedFolder(updatedSelectedFolder));
  //     dispatch(setFolderStructure(updatedSelectedFolder2));
  //     // dispatch(setFolderStructure(updatedSelectedFolder));
  //   }
  // };

  // const handleCreateView = () => {
  //   if (selectedFolder) {
  //     const newView = {
  //       name: `View ${selectedFolder.children.length}`,
  //       children: [],
  //     };

  //     // Update selectedFolder
  //     const updatedSelectedFolder = {
  //       ...selectedFolder,
  //       children: [...selectedFolder.children, newView],
  //     };

  //     // Find the index of selectedFolder in folderStructure
  //     const folderIndex = folderStructure?.children?.findIndex(
  //       (folder) => folder.name === selectedFolder.name
  //     );

  //     if (folderIndex !== -1) {
  //       const updatedFolderStructure = [...folderStructure];
  //       updatedFolderStructure.children[folderIndex] = updatedSelectedFolder;

  //       dispatch(setSelectedFolder(updatedSelectedFolder));
  //       dispatch(setFolderStructure(updatedFolderStructure));
  //     }
  //   }
  // };

  // const handleCreateView = () => {
  //   if (selectedFolder) {
  //     const newView = {
  //       name: `View ${selectedFolder.children.length}`,
  //       children: [],
  //     };

  //     const updatedSelectedFolder = {
  //       ...selectedFolder,
  //       children: [...selectedFolder.children, newView],
  //     };

  //     // const updatedFolderStructure = folderStructure.map((folder) => {
  //     //   if (folder.name === selectedFolder.name) {
  //     //     return updatedSelectedFolder;
  //     //   }
  //     //   return folder;
  //     // });

  //     const folderIndex = folderStructure.findIndex(
  //       (folder) => folder.name === selectedFolder.name
  //     );

  //     if (folderIndex !== -1) {
  //       const updatedFolderStructure = [...folderStructure];
  //       updatedFolderStructure[folderIndex].children = [
  //         ...selectedFolder.children,
  //         newView,
  //       ];

  //       dispatch(setFolderStructure(updatedFolderStructure));
  //     }

  //     dispatch(setSelectedFolder(updatedSelectedFolder));
  //   }
  // };

  // const findAndUpdateFolder = (folders, selectedFolder, newView) => {
  //   return folders.map((folder) => {
  //     if (folder.name === selectedFolder.name) {
  //       // If the current folder is the selected folder, add the new view to its children
  //       return { ...folder, children: [...folder.children, newView] };
  //     } else if (folder.children.length > 0) {
  //       // If the current folder is not the selected folder, but it has children, recurse into its children
  //       return {
  //         ...folder,
  //         children: findAndUpdateFolder(
  //           folder.children,
  //           selectedFolder,
  //           newView
  //         ),
  //       };
  //     } else {
  //       // If the current folder is not the selected folder and it has no children, return it as is
  //       return folder;
  //     }
  //   });
  // };

  const findAndUpdateFolder = (folders, selectedFolder, newView) => {
    return folders.map((folder) => {
      if (folder.name === selectedFolder.name) {
        // If the current folder is the selected folder, add the new view to its children
        return { ...folder, children: [...(folder.children || []), newView] };
      } else if (folder.children && folder.children.length > 0) {
        // If the current folder is not the selected folder, but it has children, recurse into its children
        return {
          ...folder,
          children: findAndUpdateFolder(
            folder.children,
            selectedFolder,
            newView
          ),
        };
      } else {
        // If the current folder is not the selected folder and it has no children, return it as is
        return folder;
      }
    });
  };
  

  const handleCreateView = () => {
    if (selectedFolder) {
      const newView = {
        name: `View ${selectedFolder.children.length}`,
        children: [],
      };
      // Create a copy of the selectedFolder and add the new view to its children
      const updatedSelectedFolder = {
        ...selectedFolder,
        children: [...selectedFolder.children, newView],
      };
      // Update the folderStructure with the updatedSelectedFolder
      const updatedFolderStructure = findAndUpdateFolder(
        folderStructure,
        updatedSelectedFolder,
        newView
      );
      dispatch(setFolderStructure(updatedFolderStructure));
      // Update the selectedFolder in the state
      dispatch(setSelectedFolder(updatedSelectedFolder));
    }
  };

  console.log(selectedFolder);

  const handleAddImage = () => {
    const newImage = { name: "Image" };
    const selected = selectedFolder.children;
    const selected2 = folderStructure.children;

    const updatedChildren = [...selected, newImage];
    const updatedSelectedFolder = {
      ...selectedFolder,
      children: updatedChildren,
    };
    const updatedChildren2 = [...selected2, newImage];
    const updatedSelectedFolder2 = {
      ...folderStructure,
      children: updatedChildren2,
    };
    dispatch(setSelectedFolder(updatedSelectedFolder));
    dispatch(setFolderStructure(updatedSelectedFolder2));
  };

  const handleAddText = (view) => {
    const newText = { name: "Text" };
    view.children.push(newText);
    dispatch(setFolderStructure([...folderStructure]));
  };

  //   const handleAddText = (view) => {
  //     const newText = { name: `Text ${view.children.length}` };
  //     view.children.push(newText);
  //     setFolderStructure([...folderStructure]);
  //   };

  //   return (
  //     <div>
  //       <h1>Folder Structure</h1>
  //       <div>
  //         <button onClick={handleCreateView}>Add View</button>
  //       </div>
  //       {selectedFolder && (
  //         <div>
  //           <ImageView view={selectedFolder} onAddImage={handleAddImage} />
  //           <TextView view={selectedFolder} onAddText={handleAddText} />
  //         </div>
  //       )}
  //       {folderStructure.map((rootFolder, index) => (
  //         <Folder key={index} folder={rootFolder} onItemClick={handleItemClick} />
  //       ))}
  //     </div>
  //   );
  // };

  // export default FolderStructureApp;

  return (
    <>
      <div className="popupDashboardWrapper">
        <div className="head_main">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="27"
            height="27"
            viewBox="0 0 27 27"
            fill="none"
            className="arrowSvg"
          >
            <path
              d="M18.7795 5.21543L18.6687 5.31035L10.4158 12.4822C10.1363 12.7248 9.96231 13.0887 9.96231 13.4947C9.96231 13.9008 10.1416 14.2646 10.4158 14.5072L18.6529 21.6738L18.79 21.7951C18.9219 21.8848 19.0801 21.9375 19.2488 21.9375C19.7076 21.9375 20.082 21.5473 20.082 21.0621V5.93789C20.082 5.45273 19.7076 5.0625 19.2488 5.0625C19.0748 5.0625 18.9113 5.12051 18.7795 5.21543Z"
              fill="#283249"
            />
          </svg>
          <div className="headSection">
            Add Components
            <CrossSvg closeModelPopup={closeModalComponent} />
          </div>
        </div>
        <div className="componentWrapper">
          <div className="comp_btns">
            <button
              className={showBits ? "bitBlock_btn_active" : "bitBlock_btn"}
              onClick={openBits}
            >
              Bits
            </button>
            <button
              className={showBlocks ? "bitBlock_btn_active" : "bitBlock_btn"}
              onClick={openBlocks}
            >
              Blocks
            </button>
          </div>

          {showBits && (
            <div className="all_components">
              <div className="comp_box" onClick={handleAddImage}>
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
              <div
                className="comp_box"
                // onClick={() => handleImageUpload("text")}
              >
                <TextSvg />

                <h5 className="comp_name">Text</h5>
              </div>
              <div className="comp_box" onClick={handleCreateView}>
                <ViewSvg />
                <h5 className="comp_name">View</h5>
              </div>
            </div>
          )}
          {showBlocks && (
            <div className="YourBlock_main">
              <div className="blocks">
                <DownArrowSvg />
                <span className="textHead">Your Blocks</span>
                <InfoSvg />
              </div>
              <div className="blockList">
                <div className="listLeft">
                  <div className="white_box">
                    <ClipSvg />
                  </div>
                  <h5 className="listName">Notify-details</h5>
                </div>
                <DeleteSvg openModal={openModal} />
              </div>
              <div className="blockList">
                <div className="listLeft">
                  <div className="white_box">
                    <ClipSvg />
                  </div>
                  <h5 className="listName">Notify-details</h5>
                </div>
                <DeleteSvg openModal={openModal} />
              </div>
            </div>
          )}
        </div>
      </div>
      <DeleteConfirmationPopup
        openModal={deleteConfirmationModal}
        onCloseModal1={closeModal}
      />
    </>
  );
};

export default AddComponentPopup;
