import React from "react";

export const BasicForm = () => {
  return (
    <React.Fragment>
      <div>
        <form>
          <div>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" placeholder="johndoe@gmail.com"/>
          </div>
          <div>
            <label htmlFor="password">Password:</label>
            <input type="password" id="password" placeholder="******"/>
          </div>
          <div>
            <label htmlFor="confirmPassword">Confirm Password:</label>
            <input type="password" id="confirmPassword" placeholder="******"/>
          </div>
        </form>
      </div>
    </React.Fragment>
  );
};
