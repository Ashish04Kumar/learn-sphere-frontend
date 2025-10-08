import { Menu, School } from "lucide-react";
import React, { useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "./ui/button";
import DarkMode from "@/DarkMode";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useLogoutUserMutation } from "@/features/api/authApi";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);

  console.log("&turytr", user);
  const role = user?.role;
  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();
  const navigate = useNavigate();
  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "User log out.");
      navigate("/login");
    }
  }, [isSuccess]);
  const logoutHandler = async () => {
    await logoutUser();
  };

  return (
    <div className="h-16 dark:bg-[#020817] bg-white border-b dark:border-b-gray-800 border-b-gray-200 fixed top-0 left-0 right-0 duration-300 z-50 ">
      {/* Desktop Navbar*/}
      <div className="md:flex max-w-7xl hidden mx-auto justify-between items-center gap-10 h-full">
        <div className="flex items-center gap-2">
          <School size={"30"} />
          <Link to="/" className="cursor-pointer">
            <h1 className="hidden md:block font-extrabold text-2xl">
              E-Learning
            </h1>
          </Link>
        </div>
        <div className="flex items-center gap-8">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Avatar>
                  <AvatarImage src={user?.photoURL} />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link to="my-learning">My Learning</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link to="profile">Edit Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logoutHandler}>
                  Logout
                </DropdownMenuItem>
                {user?.role === "instructor" && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Link to="/admin/dashboard">Dashboard</Link>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button>Signup</Button>
            </div>
          )}
          <DarkMode />
        </div>
      </div>
      {/* Mobile Navbar */}
      <div className="flex items-center justify-between h-full px-4 md:hidden">
        <Link to="/" className="cursor-pointer">
          <h1 className="font-extrabold text-2xl">E-Learning</h1>
        </Link>
        <Sheet>
          <SheetTrigger>
            <Button size="icon" className="rounded-full  " variant="outline">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent className="flex flex-col">
            <SheetHeader className="flex flex-row items-center justify-between mt-2">
              <SheetTitle>E-Learning</SheetTitle>
              <DarkMode />
            </SheetHeader>
            <Separator className="my-4" />
            <nav className="flex flex-col space-y-4">
              <SheetClose asChild>
                <Link
                  to="/my-learning"
                  className="text-lg font-medium hover:underline"
                >
                  My Learning
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/profile"
                  className="text-lg font-medium hover:underline"
                >
                  Edit Profile
                </Link>
              </SheetClose>
              {role === "instructor" && (
                <SheetClose asChild>
                  <Link
                    to="/admin/dashboard"
                    className="text-lg font-medium hover:underline"
                  >
                    Dashboard
                  </Link>
                </SheetClose>
              )}
              <Button
                variant="ghost"
                className="justify-start text-left p-0 text-lg font-medium text-red-600 hover:underline"
                onClick={() => {
                  logoutHandler();
                }}
              >
                Logout
              </Button>
            </nav>
            {role === "instructor" && (
              <SheetFooter className="mt-auto">
                <SheetClose asChild>
                  <Link to="/dashboard">
                    <Button className="w-full">Dashboard</Button>
                  </Link>
                </SheetClose>
              </SheetFooter>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default Navbar;
