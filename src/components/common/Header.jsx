import {useAuth} from "../../context/Index";

const Header = ({ setUser }) => {
  const {loggedInUser, logout } = useAuth();

  const handleLogout = () => {
    setUser("");
    logout();
  };

  return (
    <>
      <div className="flex items-end justify-between">
        <h1 className="text-2xl">
          Hello <br />
          <span className="text-3xl font-semibold">
            {loggedInUser?.firstName} 👋
          </span>
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-5 py-2 rounded-lg font-medium cursor-pointer"
        >
          Log Out
        </button>
      </div>
    </>
  );
};

export default Header;
