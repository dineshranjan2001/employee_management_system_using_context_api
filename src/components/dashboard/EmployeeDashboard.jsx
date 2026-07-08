import { Header, TaskList, TaskNumberCard } from "../Index";

const EmployeeDashboard = ({setUser,taskCount,tasks}) => {
  return (
    <>
      <div className="p-10 bg-[#1C1C1C] h-screen">
        <Header setUser={setUser}/>
        <TaskNumberCard taskCount={taskCount}/>
        <TaskList tasks={tasks}/>
      </div>
    </>
  );
};

export default EmployeeDashboard;
