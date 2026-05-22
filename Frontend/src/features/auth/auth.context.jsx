import { createContext, useState } from "react";
import { getme } from "./services/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const getAndSetUser = async () => {
  //     const data = await getme();
  //     console.log(data);
  //     setUser(data.user);
  //     setLoading(false);
  //   };

  //   getAndSetUser();
  // }, []);

//   useEffect(() => {
//   const getAndSetUser = async () => {
//     try {
//       const data = await getme();

//       console.log(data);

//       setUser(data.user);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   getAndSetUser();
// }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, setLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
