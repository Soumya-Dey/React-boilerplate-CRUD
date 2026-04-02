import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

export const fetchUsers = () => async (dispatch) => {
  dispatch({ type: 'FETCH_USERS_REQUEST' });
  try {
    const res = await axios.get(BASE_URL);
    dispatch({ type: 'FETCH_USERS_SUCCESS', payload: res.data });
  } catch (err) {
    dispatch({ type: 'FETCH_USERS_FAILURE', payload: err.message });
  }
};

export const addUser = (user) => async (dispatch) => {
  const res = await axios.post(BASE_URL, user);
  dispatch({ type: 'ADD_USER', payload: res.data });
};

export const deleteUser = (id) => async (dispatch) => {
  await axios.delete(`${BASE_URL}/${id}`);
  dispatch({ type: 'DELETE_USER', payload: id });
};
