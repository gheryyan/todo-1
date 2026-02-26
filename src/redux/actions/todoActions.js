import axios from 'axios';

export const FETCH_TODOS = 'FETCH_TODOS';
export const ADD_TODO = 'ADD_TODO';
export const DELETE_TODO = 'DELETE_TODO';
export const TOGGLE_TODO = 'TOGGLE_TODO';

export const fetchTodos = () => async (dispatch) => {
  const res = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=10');
  dispatch({ type: FETCH_TODOS, payload: res.data });
};

export const addTodo = (title) => async (dispatch) => {
  const res = await axios.post('https://jsonplaceholder.typicode.com/todos', {
    title,
    completed: false,
    userId: 1
  });
  dispatch({ type: ADD_TODO, payload: res.data });

};
export const deleteTodo = (id) => async (dispatch) => {
  await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
  dispatch({ type: DELETE_TODO, payload: id });
};

export const toggleTodo = (todo) => async (dispatch) => {
  const res = await axios.put(
    `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
    { ...todo, completed: !todo.completed }
  );
  dispatch({ type: TOGGLE_TODO, payload: res.data });
};