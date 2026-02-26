import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/actions/todoActions";

const InputTodo = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    const sanitizedText = text.replace(/<[^>]*>?/gm, "");

    dispatch(addTodo(sanitizedText));
    setText(""); 
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 max-w-2xl mx-auto px-4"
      >
        <input
          type="text"
          placeholder="Tambah tugas baru..."
          className="flex-1 p-4 bg-[#262626] text-white border border-[#333333] rounded-lg outline-none focus:border-[#4EA8DE] transition"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          className="bg-[#1E6F9F] text-white p-4 rounded-lg font-bold flex items-center gap-2 hover:bg-[#4EA8DE] transition"
        >
          Tambah{" "}
          <span className="border-2 border-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            +
          </span>
        </button>
      </form>
    </div>
  );
};

export default InputTodo;
