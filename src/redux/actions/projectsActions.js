import { toast } from "react-toastify";
import axiosInstance from "../axiosInstance";
import {
  SET_DELETE_MY_PROJECT,
  SET_MY_NEW_PROJECT,
  SET_MY_PROJECTS,
  SET_PAGE_LOADING,
} from "../types";

const config = {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("access_token")}`,
  },
};
export const setPageLoading = (data) => (dispatch) => {
  dispatch({
    type: SET_PAGE_LOADING,
    payload: data,
  });
};

export const getMyProjects = () => (dispatch) => {
  dispatch(setPageLoading(true));

  axiosInstance.get("projects", config).then((res) => {
    if (res.status) {
      dispatch({
        type: SET_MY_PROJECTS,
        payload: res.data,
      });
      dispatch(setPageLoading(false));
    }
  });
};

export const addMyNewProject = (data, onCloseModal) => (dispatch) => {
  dispatch(setPageLoading(true));
  axiosInstance.post("addproject", data, config).then((res) => {
    if (res.status) {
      toast.success(res.data.message);
      dispatch({
        type: SET_MY_NEW_PROJECT,
        payload: res.data,
      });
      onCloseModal();
      dispatch(setPageLoading(false));
    } else {
      toast.error(res.data.message);
    }
  });
};

export const deleteMyProjectData = (data, onCloseModal) => (dispatch) => {
  axiosInstance.delete(`projects/${data}`, config).then((res) => {
    if (res.status) {
      toast.success(res.data.message);
      dispatch({
        type: SET_DELETE_MY_PROJECT,
        payload: res.data,
      });
      onCloseModal();
    } else {
      toast.error(res.data.message);
    }
  });
};
