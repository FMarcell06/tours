import React from "react";
import { MyModal } from "./MyModal";
import { useState } from "react";

export const MyCard = ({ id, name, image, price, info }) => {
      const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="max-w-sm h-90 w-65 flex flex-col justify-between bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <a href="#">
            <div className="h-45 overflow-hidden">
                <img
                    className="rounded-t-lg object-cover w-full h-full"
                    src={image}
                    alt=""
                />
            </div>
        </a>
        <div className="p-5">
          <a href="#">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {name}
            </h5>
          </a>
          <button
          onClick={()=>setOpen(true)}
            href="#"
            data-modal-target="small-modal" data-modal-toggle="small-modal" 
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800  dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 hover:scale-110 transition" type="button"
          >
            Read more
          </button>
        </div>
      </div>
            {open && <MyModal setOpen={setOpen} open={open} name={name} info={info} image={image} price={price} />}
    </div>
  );
};
