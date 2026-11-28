import React, { useEffect, useState } from "react";

export const ReactHookForm = () => {
  // useEffect(()=>console.log("componentRendered"))

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault()
    // mk api call to save data
    // reset form
    setEmail("")
    setPassword("")
    setConfirmPassword("")
  }

  return (
    <React.Fragment>
      <div className="bg-blue-200 min-h-screen py-32 px-10">
        <form className="bg-white p-10 md:w-3/4 lg:w-1/2 mx-auto shadow rounded-lg" onSubmit={handleSubmit}>
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block font-bold text-gray-600 mb-2"
            >
              Email:
            </label>
            <input
              type="email"
              id="email"
              placeholder="johndoe@gmail.com"
              className="border border-gray-700 rounded px-4 py-2 w-full shadow"
              required
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block font-bold text-gray-600 mb-2"
            >
              Password:
            </label>
            <input
              type="password"
              id="password"
              placeholder="******"
              className="border border-gray-700 rounded px-4 py-2 w-full shadow"
              required
              minLength={6}
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="confirmPassword"
              className="block font-bold text-gray-600 mb-2"
            >
              Confirm Password:
            </label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="******"
              className="border border-gray-700 rounded px-4 py-2 w-full shadow"
              required
              onChange={(e) => setConfirmPassword(e.target.value)}
              value={confirmPassword}
            />
          </div>
          <button className="block bg-blue-500 text-white rounded-lg w-full p-2">
            Submit
          </button>
        </form>
      </div>
    </React.Fragment>
  );
};
