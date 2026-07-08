import { useState } from "react";

const Login = ({handleLoginDetails}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const longinDataHandler = (e) => {
    e.preventDefault();
    console.log("Login Data ", email, " and ", password);
    handleLoginDetails(email,password);
    setEmail("");
    setPassword("");
  };
  return (
    <>
      <div className="flex  h-screen w-screen justify-center items-center">
        <div className="border-2 border-emerald-600 p-20 rounded-lg">
          <form
            className="flex flex-col items-center justify-center"
            onSubmit={(e) => longinDataHandler(e)}
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-2 border-emerald-600 rounded-full py-3 px-5 text-xl outline-none placeholder:text-gray-400"
            />
            <input
              type="password"
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-2 border-emerald-600 rounded-full py-3 px-5 text-xl outline-none mt-2 placeholder:text-gray-400"
            />
            <button className="mt-7 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full placeholder:text-white cursor-pointer">
              Log in
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
