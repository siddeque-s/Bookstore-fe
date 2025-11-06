import React from "react";

const Auth = () => {
  return (
    <div>
      {/* <div className='h-screen flex justify-center items-center bg-[url("https://images.unsplash.com/photo-1610072175216-df383b91b89d?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")] bg-cover bg-center bg-no-repeat'>
        <div className="w-110 h-100 mt-10 bg-blue-950 rounded-[7px]">
          <div className="flex justify-center items-center">
            <div className="w-[90%]">
              <input
                className="bg-white w-[99%] p-3 rounded-[10px] mt-10"
                placeholder="Enter Username"
                type="text"
              />

              <input
                className="bg-white w-[99%] p-3 rounded-[10px] mt-10"
                placeholder="Enter Email"
                type="text"
              />
              <input
                className="bg-white w-[99%] p-3 rounded-[10px] mt-10"
                type="text"
                placeholder="Enter password"
              />
            </div>
          </div>

          <div className="text-center">
            <button className="mt-8 w-[93%] p-3 rounded-[10px] bg-green-600 text-[1.15rem] text-white">
              Register
            </button>
          </div>
        </div>
      </div> */}

      <div className='h-screen flex justify-center items-center bg-[url("https://images.unsplash.com/photo-1610072175216-df383b91b89d?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")] bg-cover bg-center bg-no-repeat'>
        <div className="w-110 h-80 mt-10 bg-blue-950 rounded-[7px]">
          <div className="flex justify-center items-center">
            <div className="w-[90%]">
              <input
                className="bg-white w-[99%] p-3 rounded-[10px] mt-10"
                placeholder="Enter Email"
                type="text"
              />
              <input
                className="bg-white w-[99%] p-3 rounded-[10px] mt-10"
                type="text"
                placeholder="Enter password"
              />
            </div>
          </div>

          <div className="text-center">
            <button className="mt-8 w-[93%] p-3 rounded-[10px] bg-green-600 text-[1.15rem] text-white">
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
