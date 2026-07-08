import TaskCard from "../common/TaskCard";

const TaskList = ({tasks}) => {
  return (
    <>
      <div
        id="taskList"
        className="h-[55%] w-full mt-10 py-5 flex items-center justify-start gap-5 flex-nowrap overflow-x-auto"
      >
        <TaskCard tasks={tasks} />
      </div>
    </>
  );
};

export default TaskList;
