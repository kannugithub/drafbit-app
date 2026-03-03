import { toast } from "react-toastify";
import axiosInstance from "../axiosInstance";
import {
  SET_DEFAULT_VALUES,
  SET_MY_ASSETS,
  SET_MY_NEW_ASSETS,
  SET_DELETE_MY_NEW_ASSETS,
  SET_SCREEN_DETAILS,
  SET_MYNEWDATA,
  SET_MYNEWDATA2,
} from "../types";

const config = {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("access_token")}`,
  },
};

export const setDefaultValues = (data) => (dispatch) => {
  dispatch({
    type: SET_DEFAULT_VALUES,
    payload: data,
  });
};
export const setFolderStructure = (data) => (dispatch) => {
  dispatch({
    type: SET_MYNEWDATA,
    payload: data,
  });
};
export const setSelectedFolder = (data) => (dispatch) => {
  dispatch({
    type: SET_MYNEWDATA2,
    payload: data,
  });
};

export const setSelectedScreen = (data) => (dispatch) => {
  dispatch({
    type: SET_SCREEN_DETAILS,
    payload: data,
  });
};

export const getMyAllAssets = (id) => (dispatch) => {
  axiosInstance.get(`project/assets/${id}`, config).then((res) => {
    if (res.status) {
      dispatch({
        type: SET_MY_ASSETS,
        payload: res.data.images,
      });
    }
  });
};

export const addMyAllAssests = (data) => (dispatch) => {
  axiosInstance.post("project/assets", data, config).then((res) => {
    if (res.status) {
      toast.success(res.data.message);
      dispatch({
        type: SET_MY_NEW_ASSETS,
        payload: res.data,
      });
    } else {
      toast.error(res.data.message);
    }
  });
};

export const deleteMyAllAssests = (project, data) => (dispatch) => {
  axiosInstance
    .delete(`project/assets/${project}/${data}`, config)
    .then((res) => {
      if (res.status) {
        toast.success(res.data.message);
        dispatch({
          type: SET_DELETE_MY_NEW_ASSETS,
          payload: res.data,
        });
      } else {
        toast.error(res.data.message);
      }
    });
};

// export const deleteMyAllAssests = (dat)
