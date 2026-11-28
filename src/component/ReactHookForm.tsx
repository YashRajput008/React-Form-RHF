import React from "react";
import { useForm } from "react-hook-form";

export const ReactHookForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <React.Fragment>
      <div className="bg-blue-200 min-h-screen py-32 px-10">
        <form
          onSubmit={handleSubmit(console.log)}
          className="bg-white p-10 md:w-3/4 lg:w-1/2 mx-auto shadow rounded-lg"
        >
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
              {...register("email")}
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
              {...register("password")}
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
              {...register("confirmPassword")}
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
