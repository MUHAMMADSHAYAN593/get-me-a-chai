"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { FaHome, FaInfoCircle, FaMoneyBill, FaUserCircle, FaTachometerAlt } from "react-icons/fa";
import { useSession, signIn, signOut } from "next-auth/react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-blue-950 shadow-lg py-2"
          : "bg-blue-950/30 backdrop-blur-md py-4"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="text-white flex items-center gap-2 text-2xl font-bold cursor-pointer hover:text-gray-300 transition"
        >
          <img className="w-12 h-12" src="/tea.gif" alt="logo" />
          GetMeaChai
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg text-white font-medium items-center">
          <li className="flex items-center gap-2">
            <FaHome />
            <Link href="/" className="hover:text-yellow-400 transition duration-300">
              Home
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <FaInfoCircle />
            <Link href="/about" className="hover:text-yellow-400 transition duration-300">
              About
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <FaMoneyBill />
            <Link href="/checkout" className="hover:text-yellow-400 transition duration-300">
              Donations
            </Link>
          </li>
        </ul>

        {/* Auth Section */}
        <div className="hidden md:block relative">
          {status === "loading" ? (
            <button className="bg-gray-600 text-white px-6 py-3 rounded-lg shadow-md">
              Loading...
            </button>
          ) : session ? (
            <div className="flex items-center gap-3">
              {/* Avatar */}
              {session.user?.image ? (
                <img
                  src={session.user.image}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-yellow-400"
                />
              ) : (
                <FaUserCircle className="text-white text-3xl" />
              )}

              {/* Welcome Button */}
              <div className="relative group">
                <button className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex items-center gap-2">
                  Welcome {session.user?.name || session.user?.email}
                </button>

                {/* Dropdown */}
                <div className="absolute hidden group-hover:block right-0 mt-2 w-44 bg-white divide-y divide-gray-100 rounded-lg shadow-lg dark:bg-gray-700 z-50">
                  <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                    <li>
                      <Link
                        href="/dashboard"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={`/${session.user?.name || "profile"}`}
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Your Page
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={() => signOut()}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <Link href={"/login"}>
              <button className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 shadow-lg font-semibold rounded-lg text-lg px-6 py-3 transition duration-300">
                Login
              </button>
            </Link>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger>
              <Menu size={28} className="text-white cursor-pointer" />
            </SheetTrigger>
            <SheetContent side="left" className="bg-blue-950 text-white border-none p-0 flex flex-col">
              <SheetHeader className="p-4 border-b border-gray-700">
                <SheetTitle className="flex items-center gap-3">
                  {session?.user?.image ? (
                    <img
                      src={session.user.image}
                      alt="User"
                      className="w-10 h-10 rounded-full border-2 border-yellow-400"
                    />
                  ) : (
                    <FaUserCircle className="text-white text-3xl" />
                  )}
                  {session ? (
                    <span className="text-sm font-bold overflow-hidden whitespace-nowrap text-ellipsis">Welcome {session.user?.name || session.user?.email}</span>
                  ) : (
                    "Menu"
                  )}
                </SheetTitle>
              </SheetHeader>

              <ul className="flex flex-col gap-5 mt-6 text-lg font-medium p-4 flex-grow">
                <li className="flex items-center gap-3">
                  <FaHome />
                  <Link href="/" className="hover:text-yellow-400" onClick={() => document.body.click()}>
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-3">
                  <FaInfoCircle />
                  <Link href="/about" className="hover:text-yellow-400" onClick={() => document.body.click()}>
                    About
                  </Link>
                </li>
                {session && (
                  <>
                    <li className="flex items-center gap-3">
                      <FaUserCircle />
                      <Link
                        href={`/${session.user?.name || "profile"}`}
                        className="hover:text-yellow-400"
                        onClick={() => document.body.click()}
                      >
                        Your Page
                      </Link>
                    </li>
                    <li className="flex items-center gap-3">
                      <FaTachometerAlt />
                      <Link href="/dashboard" className="hover:text-yellow-400" onClick={() => document.body.click()}>
                        Dashboard
                      </Link>
                    </li>
                  </>
                )}
              </ul>

              <div className="p-4 border-t border-gray-700 mt-auto">
                {session ? (
                  <button
                    onClick={() => signOut()}
                    className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-lg shadow-md transition duration-300 w-full text-white font-semibold"
                  >
                    Logout
                  </button>
                ) : (
                  <Link href={"/login"}>
                    <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 px-6 py-2 rounded-lg shadow-md transition duration-300 w-full text-white font-semibold">
                      Login
                    </button>
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;