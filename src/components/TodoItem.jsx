import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo } from '../redux/actions/todoActions';

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTodo(todo));
  };

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id));
  };

  return (
    <div className="flex items-center justify-between p-4 bg-[#F2F2F2] border border-[#D9D9D9] rounded-lg mb-3">
      <div className="flex items-center gap-4">
        <button
          onClick={handleToggle}
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
            ${todo.completed ? 'bg-[#5E60CE] border-[#5E60CE]' : 'border-[#4EA8DE]'}`}
        >
          {todo.completed && <span className="text-white text-[10px]">✓</span>}
        </button>

        <p className={`text-sm ${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
          {todo.title}
        </p>
      </div>

      <button
        onClick={handleDelete}
        className="text-gray-400 hover:text-red-500"
      >
        🗑️
      </button>
    </div>
  );
};

export default TodoItem;