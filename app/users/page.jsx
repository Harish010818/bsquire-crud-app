"use client";

import { useEffect, useState } from "react";
import { getAllUsers } from "../lib/usersApi";
import { useRouter } from "next/navigation";

const Users = () => {
  const [users, setUsers] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchUsers = async () => {

      const data = await getAllUsers();

      // get all deleted user from local storage
      const deleted = JSON.parse(localStorage.getItem("deleteUsers") || "[]");

      // filter them out from original list which coming jsonplaceholder API
      const filtered = data.filter((user) => !deleted.includes(String(user.id)));
        
      setUsers(filtered);
    };

    fetchUsers();
  }, []);


  const onClickHandler = (id) => {
    router.push(`/users/${id}`);
  };

  return (
    <div className="p-6">
      <div className="text-2xl font-bold mb-6">All Users</div>
      <div className="grid grid-cols-4 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white shadow-md rounded-xl p-4 border hover:shadow-lg"
          >
            <p className="text-lg font-semibold">{user.name}</p>
            <p className="text-sm text-gray-600">{user.email}</p>
            <button
              className="cursor-pointer"
              onClick={() => onClickHandler(user.id)}
            >
              View more
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;