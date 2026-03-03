import { toast } from "react-toastify";
import axiosInstance from "../axiosInstance";
import {
  SET_BTN_LOADING,
  SET_PAGE_LOADING,
  SET_NEW_SIGNUP_USER,
  VERIFY_OTP_USER,
  SET_NEW_LOGIN_USER,
  SET_NEW_PASSWORD,
  SET_NEW_VERIFY_OTP,
  SET_NEW_USER_PASSWORD,
  SET_CANVAS_DATA,
  SET_PROFILE_USER,
} from "../types";

const config = {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("access_token")}`,
  },
};

export const setBtnLoading = (data) => (dispatch) => {
  dispatch({
    type: SET_BTN_LOADING,
    payload: data,
  });
};

export const setPageLoading = (data) => (dispatch) => {
  dispatch({
    type: SET_PAGE_LOADING,
    payload: data,
  });
};

// export const canvasData = (data) => (dispatch) => {
//   dispatch({
//     type: SET_CANVAS_DATA,
//     payload: data,
//   });
// };

export const addUser = (data, navigate) => (dispatch) => {
  axiosInstance
    .post("register", data, config)
    .then((res) => {
      if (res.status) {
        toast.success(res?.data?.result?.message);
        localStorage.setItem("email", data.email);
        dispatch({
          type: SET_NEW_SIGNUP_USER,
          payload: res.data,
        });
        navigate("/signup-verifyOTP");
      }
    })
    .catch((error) => {
      if (error.response) {
        console.error("Error sending data to API:", error);
        toast.error(error.response.data.message);
      }
    });
};

export const verifyOTP = (data, navigate) => (dispatch) => {
  axiosInstance
    .post("emailotpverify", data, config)
    .then((res) => {
      if (res.status) {
        const access_token = res?.data?.result?.data?.access_token;
        localStorage.setItem("access_token", access_token);
        toast.success(res?.data?.result?.message);
        dispatch({
          type: VERIFY_OTP_USER,
          payload: res.data,
        });
        navigate("/dashboard");
      }
    })
    .catch((error) => {
      if (error.response) {
        console.error("Error sending data to API:", error);
        toast.error(error.response.data.message);
      }
    });
};

export const loginUser = (data, navigate) => (dispatch) => {
  axiosInstance
    .post("login", data, config)
    .then((res) => {
      if (res.status) {
        localStorage.setItem("access_token", res?.data?.result?.access_token);
        localStorage.setItem("user_id", res?.data?.result?.data?._id);
        toast.success(res?.data?.message);
        dispatch({
          type: SET_NEW_LOGIN_USER,
          payload: res.data,
        });
        navigate("/dashboard");
      }
    })
    .catch((error) => {
      if (error.response) {
        console.error("Error sending data to API:", error);
        toast.error(error.response.data.message);
      }
    });
};

export const userProfile = (data) => (dispatch) => {
  axiosInstance
    .get("profile", data, config)
    .then((res) => {
      if (res.status) {
        toast.success(res?.data?.message);
        dispatch({
          type: SET_PROFILE_USER,
          payload: res.data,
        });
      }
    })
    .catch((error) => {
      if (error.response) {
        console.error("Error sending data to API:", error);
        toast.error(error.response.data.message);
      }
    });
};

export const resetPassword = (data, navigate) => (dispatch) => {
  axiosInstance
    .post("forgotpassword", data, config)
    .then((res) => {
      if (res.status) {
        localStorage.setItem("myKey", data?.email);
        toast.success(res?.data?.message);
        dispatch({
          type: SET_NEW_PASSWORD,
          payload: res.data,
        });
        navigate("/verifyOTP");
      }
    })
    .catch((error) => {
      if (error.response) {
        console.error("Error sending data to API:", error);
        toast.error(error.response.data.message, {
          position: toast.POSITION.TOP_CENTER,
        });
      }
    });
};

export const verifyUserOtp = (data, navigate) => (dispatch) => {
  axiosInstance
    .post("otpverify", data, config)
    .then((res) => {
      if (res.status) {
        toast.success(res?.data?.result?.message, {
          position: toast.POSITION.TOP_CENTER,
        });
        dispatch({
          type: SET_NEW_VERIFY_OTP,
          payload: res.data,
        });
        navigate("/setPassword");
      }
    })
    .catch((error) => {
      if (error.response) {
        console.error("Error sending data to API:", error);
        toast.error(error.response.data.message, {
          position: toast.POSITION.TOP_CENTER,
        });
      }
    });
};

export const setUserPassword = (data, navigate) => (dispatch) => {
  axiosInstance
    .post("setPassword", data, config)
    .then((res) => {
      if (res.status) {
        toast.success(res?.data?.result?.message, {
          position: toast.POSITION.TOP_CENTER,
        });
        dispatch({
          type: SET_NEW_USER_PASSWORD,
          payload: res.data,
        });
        navigate("/login");
      }
    })
    .catch((error) => {
      if (error.response) {
        console.error("Error sending data to API:", error);
        toast.error(error.response.data.message, {
          position: toast.POSITION.TOP_CENTER,
        });
      }
    });
};
