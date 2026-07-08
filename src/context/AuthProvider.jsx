import { useState } from 'react'
import { AuthContext } from './Index';
import { usersData } from '../utils/data';

const AuthProvider = ({children}) => {
  //localStorage.clear();


  const [userData,setUserData]=useState(usersData);

  const [loggedInUser, setLoggedInUser] = useState(()=>{
    const storedUserData=localStorage.getItem('auth_user');
    return storedUserData!==undefined? storedUserData : null
  });

    const login=(userData)=>{
      setLoggedInUser(userData);
      localStorage.setItem('auth_user',JSON.stringify(userData));
    }

    const logout=()=>{
      setLoggedInUser('');
      localStorage.removeItem('auth_user');
    }
  
    return (
      <div>
        <AuthContext.Provider value={{loggedInUser,login,logout,userData,setUserData}}>
          {children}
        </AuthContext.Provider>
      </div>
    );
}

export default AuthProvider