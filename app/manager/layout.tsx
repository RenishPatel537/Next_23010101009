"use client";
import React from "react";
import Link from "next/link";
import {
  BookA,
  CookingPot,
  icons,
  LogOut,
  NotebookPen,
  Shapes,
  ShoppingCart,
  Table,
  User,
  UserCog,
  Utensils,
  UtensilsCrossed,
} from "lucide-react";
import { usePathname } from "next/navigation";

function Managerlayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    console.log(pathname);
    if (!href) return false;
    return pathname === href;
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.replace("/");
  };

  const Menus = [
    { href: "/manager", name: "Tables", icons: <Table size={20} /> },
    { href: "manager/users", name: "Users", icons: <UserCog size={20} /> },
    {
      href: "/manager/menu-categories",
      name: "Menu Categories",
      icons: <Shapes size={20} />,
    },
    {
      href: "/manager/menu-items",
      name: "Menu Items",
      icons: <UtensilsCrossed size={20} />,
    },
    {
      href: "/manager/orders",
      name: "Orders",
      icons: <NotebookPen size={20} />,
    },
    {
      href: "/manager/order-items",
      name: "Order Items",
      icons: <ShoppingCart size={20} />,
    },
    {
      href: "/manager/kitchen-orders",
      name: "Kitchen Orders",
      icons: <CookingPot size={20} />,
    },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      <header className="flex items-center justify-between w-full h-16 px-4 bg-linear-to-r from-white to-gray-50 shadow-md border-b border-gray-200 shrink-0 z-50 backdrop-blur-sm">
        {/* logo+name */}
        <div className="flex items-center">
          <span className="text-xl font-bold text-blue-600">DineFlow POS</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-black">Renish Andani</span>
          <div className="p-2 bg-gray-100 rounded-full text-black">
            <User size={20} />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        <aside className="fixed inset-y-0 left-0 static overflow-y-auto z-40 w-64 bg-linear-to-b from-white to-gray-50 border-r border-gray-200">
          <nav className="p-4 overflow-y-auto h-full pb-20 flex flex-col gap-y-3 items-start ">
            {Menus.map((m) => {
              return (
                <Link
                  key={m.href}
                  href={m.href}
                  className={`flex items-center justify-between space-x-3 px-4 py-3 text-md font-medium rounded-lg transition-all duration-200 ${
                    isActive(m.href)
                      ? "bg-linear-to-r from-blue-50 to-blue-100 text-blue-700 shadow-md border-l-4 border-blue-500"
                      : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  {" "}
                  {m.icons} <span>{m.name}</span>
                </Link>
              );
            })}
            <div className="border-t border-gray-400">
              <button
                className="flex items-center justify-between space-x-3 px-4 py-3 text-md font-medium rounded-lg transition-all duration-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                onClick={handleLogout}
              >
                <LogOut size={20} /> <span>Log out</span>{" "}
              </button>
            </div>
          </nav>
        </aside>

        <main className="flex-1 flex flex-col h-full overflow-y-auto relative">
          <div className="flex-1 p-6">{children}</div>

          <footer className="p-6 border-t border-gray-200 bg-white text-center text-sm text-gray-500">
            2026 Test
          </footer>
        </main>
      </div>
    </div>
  );
}

export default Managerlayout;
