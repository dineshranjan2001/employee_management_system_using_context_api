import { useState } from "react";
import {
  AdminDashboard,
  EmployeeDashboard,
  Login,
} from "./components/Index";
import { useAuth } from "./context/Index";

function App() {
  const { login,userData } = useAuth();
  const [user, setUser] = useState(null);

  const handleLoginDetails = (email, password) => {
    const userDetails = userData.find(
      (user) => user?.email === email && user?.password === password,
    );
    console.log(user);
    if (userDetails) {
      setUser(userDetails);
      login(userDetails);
    } else {
      alert("Invalid Credentials");
    }
  };
  return (
    <>
      {!user ? <Login handleLoginDetails={handleLoginDetails} /> : ""}
      {user?.role === "admin" ? (
        <AdminDashboard
          setUser={setUser}
          userData={userData.filter((data) => data?.firstName !== "admin")}
        />
      ) : user?.role === "employee" ? (
        <EmployeeDashboard
          setUser={setUser}
          taskCount={user?.taskCounts}
          tasks={user?.tasks}
        />
      ) : (
        ""
      )}
    </>
  );
}

export default App;
