import React from "react";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import remove_icon from "../assets/Image/remove_icon.svg";

const DeletePopup = ({ change, projectID, handleDelete, onCloseModal }) => {
  return (
    <div>
      <Modal
        open={change}
        onClose={onCloseModal}
        center
        classNames={{
          modal: "delete_popup",
        }}
      >
        <div className="main_container">
          <div className="img_contain">
            <img src={remove_icon} alt="" />
          </div>
          <h5>Are you sure?</h5>
          <p>This item will be permanently deleted?</p>
          <div className="bt_flex">
            <button
              className="delete-btn"
              onClick={() => handleDelete(projectID)}
            >
              Delete
            </button>
            <button className="cancel-btn" onClick={onCloseModal}>
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DeletePopup;
