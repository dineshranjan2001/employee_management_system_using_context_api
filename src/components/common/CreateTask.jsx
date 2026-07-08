import { useState } from "react";
import { useAuth } from "../../context/Index";

const CreateTask = () => {
  const [taskDetails, setTaskDetails] = useState({});
  const { setUserData } = useAuth();
  const handleCreateTask = (e) => {
    e.preventDefault();
    const newTask = {
      active: true,
      newTask: true,
      completed: false,
      failed: false,
      taskTitle: taskDetails.title,
      taskDescription: taskDetails.description,
      taskDate: taskDetails.date,
      category: taskDetails.category,
    };

    setUserData((prev) => {
      return prev.map((user) => {
        if (user?.firstName !== taskDetails?.assignTo) {
          return user;
        }

        return {
          ...user,
          tasks: [...user.tasks, newTask],
          taskCounts: {
            ...user?.taskCounts,
            active: user?.taskCounts?.active + 1,
            newTask: user?.taskCounts?.newTask + 1,
          },
        };
      });
    });

    setTaskDetails({});
  };

  return (
    <>
      <div className="p-5 bg-[#1c1c1c] mt-5 rounded">
        <form
          className="flex items-start justify-between flex-wrap w-full"
          onSubmit={handleCreateTask}
        >
          <div className="w-1/2">
            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Task title</h3>
              <input
                type="text"
                placeholder="Make a UI design"
                value={taskDetails?.title}
                className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4"
                onChange={(e) => {
                  setTaskDetails({ ...taskDetails, title: e.target.value });
                }}
              />
            </div>
            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
              <input
                type="date"
                className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4"
                value={taskDetails?.date}
                onChange={(e) => {
                  setTaskDetails({ ...taskDetails, date: e.target.value });
                }}
              />
            </div>
            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Assign to</h3>
              <input
                type="text"
                placeholder="Enter employee name"
                className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4"
                value={taskDetails?.assignTo}
                onChange={(e) => {
                  setTaskDetails({ ...taskDetails, assignTo: e.target.value });
                }}
              />
            </div>
            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
              <input
                type="text"
                placeholder="Design,dev,testing"
                className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4"
                value={taskDetails?.category}
                onChange={(e) => {
                  setTaskDetails({ ...taskDetails, category: e.target.value });
                }}
              />
            </div>
          </div>
          <div className="w-2/5 flex flex-col items-start">
            <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
            <textarea
              name=""
              id=""
              cols={30}
              rows={10}
              placeholder="Enter description here..."
              className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-400"
              value={taskDetails?.description}
              onChange={(e) => {
                setTaskDetails({ ...taskDetails, description: e.target.value });
              }}
            ></textarea>
            <button className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full cursor-pointer">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateTask;
