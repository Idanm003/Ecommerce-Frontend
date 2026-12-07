import { axiosInstance as axios } from "./axiosInstance";

// Auth & Users
const AUTHENTICATE = () => "/api/public/authenticate";
const CREATE_USER = () => "/api/public/user/create";
const UPDATE_USER = () => "/api/user/update";
const DELETE_USER = () => "/api/user/delete";
const LOGOUT = () => "/api/public/logout";
const PROFILE = () => "/api/profile";

// Items
const GET_ALL_ITEMS = () => "/api/public/item/all";
const SEARCH_ITEMS = () => "/api/public/item/search";
const GET_ITEM = (itemId) => `/api/public/item/${itemId}`;

// Favorites
const GET_FAVORITES = () => "/api/favorite/all";
const ADD_FAVORITE = (itemId) => `/api/favorite/add/${itemId}`;
const REMOVE_FAVORITE = (itemId) => `/api/favorite/remove/${itemId}`;

// Orders
const GET_ALL_ORDERS = () => "/api/order/all";
const GET_TEMP_ORDER = () => "/api/order/temp";
const GET_ORDER = (orderId) => `/api/order/${orderId}`;
const ADD_ITEM_TO_ORDER = (itemId) => `/api/order/item/add/${itemId}`;
const REMOVE_ITEM_FROM_ORDER = (itemId) => `/api/order/item/remove/${itemId}`;
const DELETE_ITEM_FROM_ORDER = (itemId) => `/api/order/item/delete/${itemId}`;
const PAY_ORDER = () => "/api/order/pay";

// Auth & Users
export const authenticate = (userBody) => {
  return axios.post(AUTHENTICATE(), userBody);
};

export const logoutUser = () => {
  return axios.post(LOGOUT());
};

export const createUser = (userBody) => {
  return axios.post(CREATE_USER(), userBody);
};

export const updateUser = (userBody) => {
  return axios.put(UPDATE_USER(), userBody);
};

export const deleteUser = () => {
  return axios.delete(DELETE_USER());
};

export const getProfile = () => {
  return axios.get(PROFILE());
};

export const updateProfile = (profileBody) => {
  return axios.put(PROFILE(), profileBody);
};

// Items
export const getAllItems = () => {
  return axios.get(GET_ALL_ITEMS());
};

export const searchItems = (name) => {
  return axios.get(SEARCH_ITEMS(), { params: { name: name } });
};

export const getItem = (itemId) => {
  return axios.get(GET_ITEM(itemId));
};

// Favorites
export const getFavorites = () => {
  return axios.get(GET_FAVORITES());
};

export const addFavorite = (itemId) => {
  return axios.post(ADD_FAVORITE(itemId), null);
};

export const removeFavorite = (itemId) => {
  return axios.delete(REMOVE_FAVORITE(itemId));
};

// Orders
export const getAllOrders = () => {
  return axios.get(GET_ALL_ORDERS());
};

export const getTempOrder = () => {
  return axios.get(GET_TEMP_ORDER());
};

export const getOrder = (orderId) => {
  return axios.get(GET_ORDER(orderId));
};

export const addItemToOrder = (itemId) => {
  return axios.post(ADD_ITEM_TO_ORDER(itemId), null);
};

export const removeItemFromOrder = (itemId) => {
  return axios.delete(REMOVE_ITEM_FROM_ORDER(itemId));
};

export const deleteItemFromOrder = (itemId) => {
  return axios.delete(DELETE_ITEM_FROM_ORDER(itemId));
};

export const payOrder = () => {
  return axios.post(PAY_ORDER(), null);
};
