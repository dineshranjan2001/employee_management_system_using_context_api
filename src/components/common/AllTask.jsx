import { statusColors } from "../../utils/statuscolor";

const AllTask = ({ userData }) => {
  return (
    <>
      <div
        id="adminTaskList"
        className="p-5 bg-[#1c1c1c] mt-5 rounded h-40 overflow-auto"
      >
        {userData.map((data) => {
          return data?.tasks?.map((task,index) => {
            const statusName=Object.keys(task).find((key)=>task[key]===true)
            const status=statusColors.find((statusColor)=>statusColor?.statusName===statusName);
            return(
            <div className={`${status?.bgColorCode} mb-2 py-2 px-4 rounded flex justify-between`} key={index}>
              <h2>{data?.firstName}</h2>
              <h3>{task?.taskTitle}</h3>
              <h5>{statusName.charAt(0).toLocaleUpperCase()+statusName.slice(1)}</h5>
            </div>
            )
          });
        })}
      </div>
    </>
  );
};

export default AllTask;
