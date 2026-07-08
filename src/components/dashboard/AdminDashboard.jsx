import { AllTask, CreateTask, Header } from "../Index";

const AdminDashboard = ({setUser,userData}) => {
  return (
    <>
      <div className="h-screen w-full p-7">
        <Header setUser={setUser}  />
        <CreateTask/>
        <AllTask userData={userData}/>
      </div>
    </>
  );
};

export default AdminDashboard;
