import React, { useState } from 'react';
import UserService from  "../services/UserService";
import { useNavigate } from 'react-router-dom';

const AddUser = () => {
   let navigate = useNavigate();
  const [user, setUser] = useState({
    id: "",
    firstName: "",
    lastName: "",
    email: "",
    password:"",
  });

  const handleChange = (e) => {
    const value = e.target.value;
    setUser({ ...user, [e.target.name]: value });
  };

  const saveUser = (e) => {
    e.preventDefault();
    UserService.saveUser(user)
      .then((response) => {
        alert("Registered Successfully.");
        navigate("/login");

      })
      .catch((error) => {
        console.log(error);
      });
  };

  const reset = (e) => {
    e.preventDefault();
    setUser({
      id: "",
      firstName: "",
      lastName: "",
      email: "",
      password:"",
    });
  };

  return (
    <div className="flex max-w-2xl mx-auto shadow border-b">
    <div className="mx-auto py-8">
      <div className="font-thin text-2xl tracking-wider">
        <h1>Register New User</h1>
      </div>
      <div className="items-center justify-center h-14 w-full my-4">
        <label className="block text-gray-600 text-sm font-normal">
          First Name
        </label>
        <input
          type="text"
          name="firstName"
          value={user.firstName}
          onChange={(e) => handleChange(e)}

          className="h-10 w-96 border mt-2 px-2 py-2"></input>
      </div>
      <div className="items-center justify-center h-14 w-full my-4">
        <label className="block text-gray-600 text-sm font-normal">
          Last Name
        </label>
        <input
          type="text"
          name="lastName"
          value={user.lastName}
          onChange={(e) => handleChange(e)}

          className="h-10 w-96 border mt-2 px-2 py-2"></input>
      </div>
      <div className="items-center justify-center h-14 w-full my-4">
        <label className="block text-gray-600 text-sm font-normal">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={user.email}
          onChange={(e) => handleChange(e)}

          className="h-10 w-96 border mt-2 px-2 py-2"></input>
        </div>
        <div className="items-center justify-center h-14 w-full my-4">
        <label className="block text-gray-600 text-sm font-normal">
          Password
        </label>
        <input
          type="password"
          name="password"
          value={user.password}
          onChange={(e) => handleChange(e)}

          className="h-10 w-96 border mt-2 px-2 py-2"></input>
         </div>
      

      <div className="items-center justify-center h-14 w-full my-4 space-x-4 pt-4">
        <button
          onClick={saveUser}
          className="rounded text-white font-semibold bg-green-400 hover:bg-green-700 py-2 px-6">
          Save
        </button>
        <button
          onClick={reset}
          className="rounded text-white font-semibold bg-red-400 hover:bg-red-700 py-2 px-6">
          Clear
        </button>

         
      </div>
       <button
          onClick={() => navigate("/login")}
          className="">
          Login  {"->"}
        </button>
      </div>
     
    </div>

  )
}

export default AddUser;