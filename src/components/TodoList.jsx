import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTodos, deleteTodo, toggleTodo } from '../redux/actions/todoActions';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos, loading } = useSelector((state) => state);
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('belum-selesai');

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const uncompletedTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

  if (loading) return <div className="text-center mt-10">Memuat data...</div>;

  return (
    <div className="max-w-2xl mx-auto mt-8 px-4">
      <div className="flex border-b border-gray-200 mb-6">
        <button 
          onClick={() => setActiveTab('belum-selesai')}
          className={`pb-2 px-4 font-medium transition ${activeTab === 'belum-selesai' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-400'}`}
        >
          Belum Selesai <span className="ml-1 bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full text-xs">{uncompletedTodos.length}</span>
        </button>
        <button 
          onClick={() => setActiveTab('selesai')}
          className={`pb-2 px-4 font-medium transition ${activeTab === 'selesai' ? 'border-b-2 border-purple-500 text-purple-600' : 'text-gray-400'}`}
        >
          Selesai <span className="ml-1 bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full text-xs">{completedTodos.length}</span>
        </button>
      </div>

      {(activeTab === 'belum-selesai' ? uncompletedTodos : completedTodos).length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
          <div className="text-5xl mb-4">📋</div>
          <p className="text-gray-500">Belum ada tugas untuk saat ini.</p>
          <p className="text-gray-400 text-sm">Silahkan tambah tugas baru pada form di atas.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {(activeTab === 'belum-selesai' ? uncompletedTodos : completedTodos).map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;