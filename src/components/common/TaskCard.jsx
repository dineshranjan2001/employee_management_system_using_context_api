import { statusColors } from "../../utils/statuscolor";

const TaskCard = ({ tasks }) => {
  return (
    <>
      {tasks.map((task, index) => {
        const statusName=Object.keys(task).find((key)=>task[key]===true);
        const status=statusColors.find((statusColor)=>statusColor?.statusName===statusName);
        return (
          <div className={`shrink-0 h-full w-75 ${status?.bgColorCode} rounded-xl p-4 text-sm font-semibold`} key={index}>
            <div className="flex justify-between items-center">
              <h3 className="bg-red-500  px-6 py-1 rounded">{statusName}</h3>
              <h4 className="text-sm font-semibold">
                {
                    new Date(task?.taskDate).toLocaleDateString('en-GB',{
                        day:'numeric',
                        month:'short',
                        year:'numeric'
                    })
                }
            </h4>
            </div>
            <div className="flex items-center mt-5 gap-1">
                <h2 className="text-2xl font-semibold">{task?.taskTitle}</h2>
                <span className="bg-mauve-600 py-1 px-5 text-xs font-semibold rounded-full mt-2">{task?.category}</span>
            </div>
            
            <p className="text-sm mt-2">
              {task?.taskDescription}
            </p>
          </div>
        );
      })}
    </>
  );
};

export default TaskCard;