import React, { useState } from "react";
import { AddCircle } from "@mui/icons-material";
import GetProjects from "../Projects/GetProjects";
import DeletePopup from "../../Popup/DeletePopup";
import Newstartpopup from "../../Popup/Newstartpopup";

const Dashboard = () => {
  const [open, setOpen] = useState(false);
  const [change, setChange] = useState(false);

  const onOpenModal = () => setOpen(true);
  return (
    <>
      <div>
        <div className="main">
          <div className="coustom_container">
            <div className="p-icon">
              <div className="head">
                <h3>Dashboard</h3>
                <p>Recently Updated Projects</p>
              </div>
              <div className="img-btn-box">
                <button onClick={onOpenModal}>
                  <AddCircle />
                  {/* Starting New Project */}
                </button>
              </div>
            </div>
            <div className="map-con">
              <GetProjects onOpenModal={onOpenModal} />
            </div>
          </div>
        </div>
      </div>
      {open && <Newstartpopup open={open} setOpen={setOpen} />}
      {change && <DeletePopup change={change} setChange={setChange} />}
    </>
  );
};

export default Dashboard;
