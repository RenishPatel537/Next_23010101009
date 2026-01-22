"use client";
import AddCategoryForm from "@/components/AddCategoryForm";
import AddTablehtmlForm from "@/components/AddTableForm";
import Modal from "@/components/Modal";
import callapi from "@/lib/api";
import axios from "axios";
import { table } from "console";
import { get } from "http";
import { Pencil, Plus, Trash } from "lucide-react";
import { permission } from "process";
import React, { useEffect, useState } from "react";

interface MenuCategory {
  MenuCategoryID: number;
  MenuCategoryName: string;
  RestaurantID: number;
  RestaurantName: string;
  MenuCategoryImagePath: string;
}

function page() {
  const [tables, setTables] = useState<MenuCategory[]>();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [initialdata, setinitialdata] = useState(null);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
    const res = await callapi("/menu-categories", "get");
    setTables(res.data);
  };

  const openEdit = async (id: number) => {
    if (id) {
      const res = await callapi(`/menu-categories/${id}`, "get");
      const data = await res.data;
      console.log(data);
      await setinitialdata(data);
      setIsFormOpen(true);
    }
  };

  const handleDelete = async (id: number) => {
    if (id) {
      const ans = confirm("do you want to delete");
      if (ans) {
        const res = await callapi(`/menu-categories/${id}`, "delete");
        await fetchCategory();
      }
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 p-8 font-bold">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Menu Categories</h1>
          <button
            onClick={() => setIsFormOpen(true)}
            className="rounded-lg hover:bg-blue-700 p-2 bg-blue-600 text-white flex justify-between items-center"
          >
            {" "}
            <Plus size={10} /> Add Category
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border">
            <thead className="">
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-24">
                  Id
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-24">
                  Category Name
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-24">
                  Image Path
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-24">
                  Resturent
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-24">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tables?.map((m) => {
                return (
                  <tr
                    key={m.MenuCategoryID}
                    className="hover:bg-gray-50 transition-colors group"
                  >
                    <td className="px-6 py-4 text-sm text-gray-400 font-mono">
                      {m.MenuCategoryID}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400 font-mono">
                      {m.MenuCategoryName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400 font-mono">
                      {"-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400 font-mono">
                      {m.RestaurantName}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-x-3 items-center">
                        <button className="">
                          <Pencil
                            size={20}
                            className="text-blue-500"
                            onClick={() => openEdit(m.MenuCategoryID)}
                          />
                        </button>
                        <button className="">
                          <Trash
                            size={20}
                            className="text-red-800"
                            onClick={() => handleDelete(m.MenuCategoryID)}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {isFormOpen && (
        <Modal
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          title={"Add/Edit category"}
        >
          <AddCategoryForm
            onClose={() => {
              setIsFormOpen(false);
              fetchCategory();
            }}
            initialData={initialdata}
          />
        </Modal>
      )}
    </>
  );
}

export default page;
