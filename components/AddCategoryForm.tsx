"use client";
import callapi from "@/lib/api";
import { error } from "console";
import React, { useEffect, useState } from "react";
interface props {
  onClose: () => void;
  initialData: any;
}

function AddCategoryForm({ onClose, initialData = null }: props) {
  const [MenuCategoryName, setMenuCategoryName] = useState("");
  const [MenuCategoryImagePath, setMenuCategoryImagePath] = useState("");
  const [RestaurantID, setRestaurantID] = useState<string>();

  useEffect(() => {
    if (initialData) {
      setMenuCategoryName(initialData?.MenuCategoryName);
      setMenuCategoryImagePath(initialData?.MenuCategoryImagePath);
      setRestaurantID(initialData?.RestaurantID as string);
    }
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (initialData == null) {
      const data = { MenuCategoryName, MenuCategoryImagePath };
      const res = await callapi("/menu-categories", "post", data);
      onClose();
    } else {
      const data = {
        MenuCategoryName,
        MenuCategoryImagePath,
        RestaurantID: Number(RestaurantID),
      };
      const res = await callapi(
        `/menu-categories/${initialData.RestaurantID}`,
        "patch",
        data,
      );
      if (res.error) {
        console.log(res);
        return;
      }
      onClose();
    }
  };

  return (
    <div>
      <form className="max-w-md mx-auto">
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            className="block text-black py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=""
            required
            value={MenuCategoryName}
            onChange={(e) => setMenuCategoryName(e.target.value)}
          />
          <label className="absolute text-gray-800 text-sm text-body duration-300 transhtmlForm -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">
            MenuCategoryName
          </label>
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="file"
            className="block text-black py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=""
            required
            value={MenuCategoryImagePath}
            onChange={(e) => setMenuCategoryImagePath(e.target.value)}
          />
          <label className="absolute text-gray-800 text-gray-800. text-sm text-body duration-300 transhtmlForm -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">
            MenuCategoryImagePath
          </label>
        </div>
        {initialData && (
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="number"
              className="block text-black py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=""
              required
              value={RestaurantID}
              onChange={(e) => setRestaurantID(e.target.value)}
            />
            <label className="absolute text-gray-800 text-sm text-body duration-300 transhtmlForm -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">
              RestaurentID
            </label>
          </div>
        )}
        <button
          type="submit"
          onClick={handleSubmit}
          className="text-white bg-brand bg-blue-600 rounded-lg box-border border border-transparent hover:bg-blue-800 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default AddCategoryForm;
