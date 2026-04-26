"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getUser, deleteUser, updateUser } from "../../lib/usersApi"

const UserDetail = () => {
  const [user, setUser] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [formData, setFormData] = useState({name: "", email: ""})
  
  const { id } = useParams();
  const router = useRouter();  

  useEffect(() => {
    const fetchUser = async () => {
      const data = await getUser(id);
      setUser(data);
    };
      
  if(id)fetchUser();

  }, [id]);


const onSubmitHandler = async (e) => {
      e.preventDefault();

      // optimistic update
      setUser({...user, ...formData});
      setOpenForm(false)

      try {
         const data = await updateUser(id, formData)
      } 
      catch {}       
  } 

  const onUpdate = () => {
        setOpenForm((prev) => !prev);
        setFormData({
          name : user.name,
          email: user.email
        })
  }

  const onDelete = async () => {
    const deletedUsers = JSON.parse(localStorage.getItem("deleteUsers") || "[]");
    localStorage.setItem("deleteUsers", JSON.stringify([...deletedUsers, id]));
    router.push("/users"); // To optimistic update

    await deleteUser(id); // fake api call
  }

  if (!user)return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{user.name}</h1>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p>{user.website}</p>
      <h2 className="mt-4 font-semibold">Company:</h2>
      <p>{user.company.name}</p>
      <div className="flex flex-row gap-4 mt-2">
           <button onClick={onUpdate} className="bg-blue-500 p-2 cursor-pointer">{openForm ? "Cancel" : "Update"}</button>
           <button onClick={onDelete} className="bg-red-400 p-2 cursor-pointer">Delete</button>
      </div>
      {
        openForm && (
          <form onSubmit = {onSubmitHandler} className = "mt-4 flex flex-col gap-2 max-w-100">
               <input
                   type="text"
                   value={formData.name}
                   onChange = {(e) => setFormData({...formData, name: e.target.value})} 
                   placeholder = "Name"
                   className="border p-2" 
               />
               <input
                   type="email"
                   value={formData.email}
                   onChange = {(e) => setFormData({...formData, email: e.target.value})} 
                   placeholder = "Email"
                   className="border p-2" 
               /> 
           <button type="submit" className="bg-green-500 p-2 text-white cursor-pointer">Save</button>
          </form>
       )
      }
    </div>
  );
};

export default UserDetail;