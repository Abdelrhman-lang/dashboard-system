"use client";
import { buttonVariants } from "@/components/ui/button";
import { SignOutButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { ClipLoader } from "react-spinners";

export default function Home() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <ClipLoader color="#9333ea" size={100} />
      </div>
    );
  }
  return (
    <section className="flex items-center justify-center min-h-screen bg-linear-to-br from-purple-50 to-purple-100 w-full">
      <div className="container mx-auto px-4 py-16">
        <div className=" flex flex-col text-center gap-5">
          <h1 className="text-purple-700 text-4xl md:text-6xl">
            Welcome, {user?.firstName}
          </h1>

          <p className=" text-gray-600 text-xl md:text-2xl">
            Make stock tracking effortless: one intuitive tool to monitor
            products, prevent shortages, and reveal trends you can act on.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-5">
            <div>
              <Link
                className={`py-6 ${buttonVariants({
                  size: "lg",
                  variant: "outline",
                })}`}
                href={"/dashboard"}
              >
                Go To Dashboard
              </Link>
            </div>
            <div className="bg-purple-700 text-white px-8 py-3 rounded-lg  cursor-pointer">
              <SignOutButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
