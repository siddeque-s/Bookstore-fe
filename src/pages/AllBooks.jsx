import React from "react";

const AllBooks = () => {
  return (
    <>
      <h1 className="text-3xl text-center mt-15">All Collections</h1>
      <div className="flex justify-center mt-7">
        <input
          type="text"
          id="search"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm focus:ring-blue-500 focus:border-blue-500 block w-[25%] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="John"
          required
        />
        <button className="p-2.5 bg-blue-950 text-white">Search</button>
      </div>

      {/* category */}
      <div className="flex ms-18 mt-28 mb-10">
        <div>
          <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
            Identification
          </h3>
          <ul className="w-48 text-sm font-medium text-gray-900 bg-white dark:text-white">
            <li className="w-full">
              <div className="flex items-center ps-3">
                <input
                  id="list-radio-license"
                  type="radio"
                  value=""
                  name="list-radio"
                  className="w-4 h-4 text-blue-600"
                />
                <label
                  for="list-radio-license"
                  class="w-full py-3 ms-2 text-sm font-medium text-gray-900"
                >
                  Driver License{" "}
                </label>
              </div>
            </li>
          </ul>
        </div>

        {/* books */}
        <div className="ms-10">
          <div class="w-[300px] h-[450px] bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <a href="#">
              <img
                class="rounded-t-lg w-[99.9%] h-[50%]"
                src="https://m.media-amazon.com/images/I/91wZ7LUkvSL._AC_UF1000,1000_QL80_.jpg"
                alt=""
              />
            </a>
            <div class="p-5">
              <a href="#">
                <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Noteworthy technology acquisitions 2021
                </h5>
              </a>
              <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Here are the biggest enterprise technology acquisitions of 2021
                so far, in reverse chronological order.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AllBooks;
