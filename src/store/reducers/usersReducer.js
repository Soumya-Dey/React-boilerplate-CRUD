const initialState = {
  list: [],
  loading: false,
  error: null,
};

export default function usersReducer(state = initialState, action) {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return { ...state, loading: true };

    case 'FETCH_USERS_SUCCESS':
      return { ...state, loading: false, list: action.payload };

    case 'FETCH_USERS_FAILURE':
      return { ...state, loading: false, error: action.payload };

    case 'ADD_USER':
      return { ...state, list: [...state.list, action.payload] };

    case 'DELETE_USER':
      return {
        ...state,
        list: state.list.filter((u) => u.id !== action.payload),
      };

    default:
      return state;
  }
}
