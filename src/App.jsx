import React, { useState, useEffect } from "react";
import { Save, Pencil, Trash2, Check } from "lucide-react";
import { nanoid } from "nanoid";

const App = () => {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });
  const [dropdown, setDropdown] = useState("all");
  const [editId, setEditId] = useState(null);

  const handleAddorEdit = () => {
    if (editId !== null) {
      const newTasks = tasks.map((task) => {
        if (task.id === editId) {
          return { ...task, title: input };
        }
        return task;
      });
      handleSetTask(newTasks);
      setEditId(null);
      setInput("");
    } else {
      const newTask = {
        id: nanoid(),
        title: input,
        isCompleted: false,
      };

      handleSetTask([...tasks, newTask]);
      setInput("");
    }
  };

  const handleEdit = (task) => {
    setEditId(task.id);
    setInput(task.title);
  };

  const handleDelete = (task) => {
    const newTasks = tasks.filter((t) => t.id !== task.id);
    handleSetTask(newTasks);
  };

  const handleComplete = (task) => {
    const newTasks = tasks.map((t) => {
      if (t.id === task.id) {
        return { ...t, isCompleted: true };
      }
      return t;
    });
    handleSetTask(newTasks);
  };

  const filterTask = () => {
    if (dropdown === "uncompleted") {
      return tasks.filter((task) => !task.isCompleted);
    } else if (dropdown === "completed") {
      return tasks.filter((task) => task.isCompleted);
    } else {
      return tasks;
    }
  };

  const handleSetTask = (data) => {
    setTasks(data);
    localStorage.setItem("tasks", JSON.stringify(data));
  };
  return (
    <div className="bg-gray-300  w-full  md:px-30 flex flex-col items-center py-10 gap-14">
      <h1 className=" lg:text-8xl text-[15px] md:text-5xl bg-blue-300 w-full rounded-xl items-center flex justify-center py-4 font-[300] md:font-[600] text-white">
        Todo Manager
      </h1>

      <div className="flex flex-col w-full border rounded-xl border-gray-500 py-12 px-12 ">
        <div className="flex md:flex-row flex-col  w-full gap-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your task"
            className="outline-none md:text-[14px] lg:text-[18px] border w-full rounded-lg border-gray-500 py-3 px-4 leading-[100%] tracking-normal"
          />
          <button
            onClick={handleAddorEdit}
            className="cursor-pointer flex items-center justify-center border border-gray-500 py-3 px-4 rounded-xl bg-green-400"
          >
            {editId !== null ? (
              <div className="flex gap-2 items-center px-3 ">
                <p className="md:text-[14px] lg:text-[24px] font-[600] leading-[100%] text-white tracking-normal">
                  Save
                </p>
                <Save className="lg:size-[24px] md:size-[14px]" color="white" />
              </div>
            ) : (
              <div className="flex gap-2 items-center px-3 ">
                <p className="md:text-[14px] lg:text-[24px] font-[600] leading-[100%] text-white tracking-normal">
                  Add
                </p>
                <Save className="lg:size-[24px] md:size-[14px]" color="white" />
              </div>
            )}
          </button>
        </div>
        <div className="flex flex-col py-7 md:py-12 gap-16">
          <div className="lg:flex-row flex flex-col gap-2 md:flex-col md:gap-4 lg:gap-0  items-center md:justify-center lg:justify-between bg-blue-500 py-7 px-7 rounded-xl">
            <h1 className=" md:text-[14px] lg:text-[24px] font-[600] leading-[100%] tracking-normal text-white">
              Task List
            </h1>
            <div className="flex flex-col md:flex-col lg:flex-row items-center justify-center md:text-[14px] lg:text-[24px] leading-[100%] tracking-normal font-[600] md:gap-4 lg:gap-10 text-white">
              <select
                className="cursor-pointer bg-blue-300 text-black border-2 border-gray-500 outline-none  py-2 px-2 rounded-xl  "
                onChange={(e) => setDropdown(e.target.value)}
              >
                <option value="all">All</option>
                <option value="completed">Completed</option>
                <option value="uncompleted">Pending</option>
              </select>

              <p> Total: {filterTask(tasks).length}</p>
            </div>
          </div>
          <div className="w-full items-center justify-center  flex flex-col gap-4 border border-gray-500 rounded-xl md:px-16 py-3">
            {tasks.length === 0 ? (
              <div className="flex md:text-[14px] lg:text-[24px] font-[600] leading-[100%] tracking-normal font-[Inter] py-12">
                <p>No task found</p>
              </div>
            ) : (
              <div className="flex flex-col text-[24px] font-[600] leading-[100%] tracking-normal font-[Inter] md:py-12 w-full gap-5">
                {filterTask(tasks).length > 0 ? (
                  filterTask(tasks).map((task, index) => (
                    <div key={index} className="flex flex-col  gap-2 md:border border-gray-500 rounded-xl md:py-4 md:px-7   ">
                      <button className="
                      cursor-pointer
                      flex items-end justify-end">
                        {task.isCompleted !== true ? (
                          <div className="flex items-center justify-center text-[10px] md:text-[14px] leading-[100%] tracking-normal font-[400] gap-10 text-red-500 bg-red-200 py-2 px-3 rounded-xl">
                            <p>Pending</p>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center text-[10px] md:text-[14px] leading-[100%] tracking-normal font-[400] gap-10 text-green-500 bg-green-200 py-2 px-3 rounded-xl">
                            <p>Complete</p>
                          </div>
                        )}
                      </button>
                      <div className="flex flex-col gap-3 md:flex-col lg:flex-row w-full justify-between items-center border border-gray-500 rounded-xl py-4 px-7 ">
                        <div className="flex text-[12px] gap-5 font-[Inter] md:text-[14px] lg:text-[24px] font-[600] items-center justify-between">
                          <p>{index + 1}.</p>
                          <p>{task.title}</p>
                        </div>

                        <div className="flex flex-col gap-3 md:flex-col lg:flex-row md:gap-2 lg:mt-0 md:mt-2  items-center lg:gap-4">
                          <button
                            onClick={() => handleEdit(task)}
                            className="cursor-pointer text-[10px] flex items-center justify-center border border-gray-500 py-2 px-2  lg:py-3 md:py-1  md:px-2 lg:px-4 rounded-xl bg-green-400"
                          >
                            <div className="flex gap-2 items-center px-2">
                              <Pencil  className="lg:size-[24px] md:size-[14px] size-[10px]" color="white" />
                              <p className="md:text-[14px] lg:text-[24px] font-[600] leading-[100%] text-white tracking-normal">
                                Edit
                              </p>
                            </div>
                          </button>
                          <button
                            onClick={() => handleDelete(task)}
                            className="cursor-pointer flex items-center justify-center border border-gray-500 py-2 px-2 md:py-1 text-[10px] md:px-2  lg:px-4  lg:py-3  rounded-xl bg-red-400"
                          >
                            <div className="flex gap-2 items-center px-2   justify-between">
                              <Trash2 className="lg:size-[24px] md:size-[14px] size-[10px]" color="white" />
                              <p className=" md:text-[14px] lg:text-[24px] font-[600] leading-[100%] text-white tracking-normal">
                                Delete
                              </p>
                            </div>
                          </button>
                          <button
                            onClick={() => handleComplete(task)}
                            className="cursor-pointer flex items-center justify-center border border-gray-500 py-2 px-2 text-[10px] md:py-1  md:px-2 lg:px-4  lg:py-3   rounded-xl bg-green-400"
                          >
                            <div className="flex gap-2 items-center px-2   justify-between">
                              <Check className="lg:size-[24px] md:size-[14px] size-[10px]" color="white" />
                              <p className="  md:text-[14px] lg:text-[24px] font-[600] leading-[100%] text-white tracking-normal">
                                Complete
                              </p>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex text-[24px] font-[600] leading-[100%] tracking-normal font-[Inter] py-12">
                    <p>No task found</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
