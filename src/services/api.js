import { axiosInstance as axios } from "./axiosInstance";

// Auth & Users
const AUTHENTICATE = () => "/api/public/authenticate";
const CREATE_USER = () => "/api/public/user/create";
const UPDATE_USER = () => "/api/user/update";
const DELETE_USER = () => "/api/user/delete";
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

const authHeader = (auth) => {
  return { headers: { Authorization: "Bearer " + auth } };
};

// Auth & Users
export const authenticate = (userBody) => {
  return axios.post(AUTHENTICATE(), userBody);
};

export const createUser = (userBody) => {
  return axios.post(CREATE_USER(), userBody);
};

export const updateUser = (auth, userBody) => {
  return axios.put(UPDATE_USER(), userBody, authHeader(auth));
};

export const deleteUser = (auth) => {
  return axios.delete(DELETE_USER(), authHeader(auth));
};

export const getProfile = (auth) => {
  return axios.get(PROFILE(), authHeader(auth));
};

export const updateProfile = (auth, profileBody) => {
  return axios.put(PROFILE(), profileBody, authHeader(auth));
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
export const getFavorites = (auth) => {
  return axios.get(GET_FAVORITES(), authHeader(auth));
};

export const addFavorite = (auth, itemId) => {
  return axios.post(ADD_FAVORITE(itemId), null, authHeader(auth));
};

export const removeFavorite = (auth, itemId) => {
  return axios.delete(REMOVE_FAVORITE(itemId), authHeader(auth));
};

// Orders
export const getAllOrders = (auth) => {
  return axios.get(GET_ALL_ORDERS(), authHeader(auth));
};

export const getTempOrder = (auth) => {
  return axios.get(GET_TEMP_ORDER(), authHeader(auth));
};

export const getOrder = (auth, orderId) => {
  return axios.get(GET_ORDER(orderId), authHeader(auth));
};

export const addItemToOrder = (auth, itemId) => {
  return axios.post(ADD_ITEM_TO_ORDER(itemId), null, authHeader(auth));
};

export const removeItemFromOrder = (auth, itemId) => {
  return axios.delete(REMOVE_ITEM_FROM_ORDER(itemId), authHeader(auth));
};

export const deleteItemFromOrder = (auth, itemId) => {
  return axios.delete(DELETE_ITEM_FROM_ORDER(itemId), authHeader(auth));
};

export const payOrder = (auth) => {
  return axios.post(PAY_ORDER(), null, authHeader(auth));
};
