import React, { useEffect, useState } from "react";
import { DeleteOutline, RocketLaunch, Feed } from "@mui/icons-material";
import DeletePopup from "../../Popup/DeletePopup";
import DashboardData from "../../pages/Dashboard/DashboardData";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteMyProjectData,
  getMyProjects,
} from "../../redux/actions/projectsActions";

import Loader from "../../common/Loader/Loader";
import { useNavigate } from "react-router-dom";

const GetProjects = ({ onOpenModal }) => {
  const navigate = useNavigate();
  const maxLength = 80;
  const dispatch = useDispatch();
  const [projects, setProjects] = useState([]);
  const [change, setChange] = useState(false);
  const [deleted, setDeleted] = useState();

  const myAllProjectList = useSelector(
    (state) => state?.auth?.myAllProjectList
  );
  const newProjectCreated = useSelector(
    (state) => state?.auth?.newProjectCreated
  );
  const deleteMyProject = useSelector((state) => state?.auth?.deleteMyProject);
  const pageLoading = useSelector((state) => state?.auth?.pageLoading);

  const onDeleteModal = (data) => {
    setChange(true);
    setDeleted(data);
  };

  const onCloseModal = () => {
    setChange(false);
  };

  const handleDelete = (data) => {
    setTimeout(() => {
      onCloseModal();
    }, 1000);
    dispatch(deleteMyProjectData(data?._id, onCloseModal));
  };

  useEffect(() => {
    dispatch(getMyProjects());
  }, [newProjectCreated, deleteMyProject]);

  const navigateToDashboard = (data) => {
    localStorage.setItem("project_id", data._id);
    navigate("/workspace");
  };

  const trimText = (text, maxLength) => {
    if (text.length <= maxLength) {
      return text;
    } else {
      return text.slice(0, maxLength) + " ...";
    }
  };

  return (
    <>
      {pageLoading ? (
        <Loader />
      ) : (
        <div className="all-products">
          {myAllProjectList && myAllProjectList.length > 0 ? (
            myAllProjectList.map((items, key) => (
              <div key={key}>
                <div className="main-product">
                  <div className="delete-sec">
                    <DeleteOutline onClick={() => onDeleteModal(items)} />
                    {change && (
                      <DeletePopup
                        change={change}
                        projectID={deleted}
                        handleDelete={handleDelete}
                        onCloseModal={onCloseModal}
                      />
                    )}
                  </div>
                  <div
                    className="inner_project"
                    onClick={() => navigateToDashboard(items)}
                  >
                    <div className="head-sec">
                      <div className="left-sec">
                        <img
                          src={items.logo_url}
                          alt={`Logo for ${items.projectname}`}
                        />
                      </div>
                    </div>
                    <div className="body-sec">
                      <h4>{items.projectname}</h4>
                      <p>{trimText(items.description, maxLength)}</p>
                    </div>

                    <div className="bottom-sec">
                      <div className="left-sec">
                        <span>
                          <RocketLaunch />
                        </span>
                        <span>V2.0</span>
                      </div>
                      <div className="mid-sec">
                        <span>
                          <Feed />
                        </span>
                        <span>29</span>
                      </div>
                      <div className="right-sec">
                        <span>Edited 2 days ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-data-available">
              No Data Available! Please Create a Project
            </p>
          )}
          <div className="Add_conatiner" onClick={onOpenModal}>
            <div className="icon-img">
              <img src="/assets/Image/plusIcon.svg" alt="" />
            </div>
            <div className="text">
              <h1>Add New Project</h1>
              <p>Add New Project And Design File</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GetProjects;
