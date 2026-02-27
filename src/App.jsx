import React, { Suspense, lazy } from 'react';
import InputTodo from './components/InputTodo';

const TodoList = lazy(() => import('./components/TodoList'));

function App() {
  return (
    <div className="min-h-screen bg-white">
      
      <header className="bg-[#F2F2F2] py-16 flex flex-col items-center justify-center">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🚀</span>
          <h1 className="text-4xl font-black italic">
            <span className="text-[#4EA8DE]">to</span>
            <span className="text-[#5E60CE]">do</span>
          </h1>
        </div>
      </header>

      <main className="-mt-8 max-w-2xl mx-auto px-4">
        <InputTodo />

        <Suspense
          fallback={
            <div className="text-center mt-10 text-gray-400">
              Loading List...
            </div>
          }
        >
          <TodoList />
        </Suspense>

      </main>
    </div>
  );
}

export default App;