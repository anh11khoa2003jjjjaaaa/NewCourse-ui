// // UserContext.js
// import React, { createContext, useState, useContext } from "react";

// // Tạo UserContext
// const UserContext = createContext();

// // Hook tiện ích để sử dụng UserContext
// export const useUser = () => useContext(UserContext);

// // UserProvider
// export const UserProvider = ({ children }) => {
//   const [userct, setUser] = useState(null);

//   const login = (userData) => setUser(userData); // Đăng nhập và lưu thông tin người dùng
//   const updateUser = (updatedData) => setUser((prev) => ({ ...prev, ...updatedData })); // Cập nhật thông tin
//   const logout = () => setUser(null); // Đăng xuất

//   return (
//     <UserContext.Provider value={{ userct, login, updateUser, logout }}>
//       {children}
//     </UserContext.Provider>
//   );
// };
