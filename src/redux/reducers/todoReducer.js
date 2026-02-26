import { FETCH_TODOS, ADD_TODO, DELETE_TODO, TOGGLE_TODO } from '../actions/todoActions';

const initialState = {
  todos: [],
  loading: false,
  error: null
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_TODOS:
      return { ...state, todos: action.payload, loading: false };
    case ADD_TODO:
      return { ...state, todos: [action.payload, ...state.todos] };
    case DELETE_TODO:
      return { ...state, todos: state.todos.filter(todo => todo.id !== action.payload) };
    case TOGGLE_TODO:
      return { 
        ...state, 
        todos: state.todos.map(todo => 
          todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
        ) 
      };
    default:
      return state;
  }
};

export default todoReducer;