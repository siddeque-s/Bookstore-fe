import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      <div
        className="bg-[url('https://images.unsplash.com/photo-1532012197267-da84d127e765?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Ym9va3xlbnwwfHwwfHx8MA%3D%3D')]
bg-cover bg-center bg-no-repeat
flex flex-col justify-center items-center 
w-screen h-[70vh] text-white text-center"
      >
        <div className="text-white">
          <h1 className="text-center text-6xl">Wonderful Gifts</h1>
          <h4 className="text-center text-2xl">
            Give your family and friends a book
          </h4>

          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Search Books"
              className="bg-white w-full p-3 pr-10 rounded-3xl placeholder-gray-500 text-gray-800"
            />
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500"
            />
          </div>
        </div>
      </div>


<div className="ms-30 me-30">

   <div>
        <h3 className="text-center mt-12 text-2xl">NEW ARRIVALS</h3>
        <h1 className="text-center my-2 text-4xl">
          Explore Our Latest Collection
        </h1>

        <div className="flex justify-center mt-9">
          <div class="w-[40vh] bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <div>
              <a href="#">
                <img
                  class="rounded-t-lg w-100"
                  src="https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1627042661i/58613224.jpg"
                  alt=""
                />
              </a>
              <div class="p-5">
                <a href="#">
                  <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    hjvg
                  </h5>
                </a>
                <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  {" "}
                  acquisitions of 2021 so far, in reverse chronological order.
                </p>
                <a
                  href="#"
                  class="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                  Read more
                  <svg
                    class="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 10"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M1 5h12m0 0L9 1m4 4L9 9"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-7">
          <button className="bg-blue-900 py-2 px-4 text-white hover:bg-white hover:text-blue-900 hover:border-2 hover:border-blue-900">
            Explore More
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2">
        <div className="mt-30">
          <h3 className="text-2xl text-center">FEATURED AUTHORS</h3>
          <h2 className="text-4xl text-center">Captivates with every word</h2>
          <p className="mt-7 text-[1.15rem]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur
            vero iure tenetur quaerat consequuntur ullam necessitatibus vitae
            laudantium ab doloribus magni eaque obcaecati, omnis odio similique
            culpa dolorum, asperiores placeat?
          </p>
          <p className="mt-2 text-[1.15rem]">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Dignissimos nesciunt eveniet ad sed neque porro in laudantium optio,
            corrupti expedita, excepturi nulla, tempora sequi totam recusandae
            distinctio fugiat voluptates. Porro.
          </p>
        </div>
        <div className="mt-30 ms-20">
          <img
            className="w-[99%] h-100"
            src="https://thumbs.dreamstime.com/b/portrait-male-african-american-professional-possibly-business-executive-corporate-ceo-finance-attorney-lawyer-sales-stylish-155546880.jpg"
            alt=""
          />
        </div>
      </div>

      <div>
        <h3 className="text-center text-2xl mt-25">TESTIMONIALS</h3>
        <h1 className="text-center text-3xl">See What Others Are Saying</h1>
        <div>
          <div className="text-center">
            <div className="flex justify-center">
              <img
                className="w-50 h-50 rounded-[50%]"
                src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
                alt=""
              />
            </div>

            <h6 className="text-[1.25rem]">Treesa Joseph</h6>
          </div>

          <p className="text-[1.12rem] mt-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi
            tempora, at nesciunt, suscipit blanditiis molestias vitae recusandae
            debitis cupiditate beatae earum distinctio quis labore voluptatum
            officiis? Et aperiam maxime tempore. Vitae culpa ratione tempora
            ipsa aliquid. Totam voluptatum nesciunt nostrum aut. Dolore dolores
            architecto odio temporibus facilis ducimus ipsam voluptates.
            Similique deserunt saepe quo aliquam veritatis nostrum a perferendis
            sed.
          </p>
        </div>
      </div>



</div>




   
    </div>
  );
};
export default Home;
