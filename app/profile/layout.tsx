import type { ReactNode } from "react";
import ProfileSidebar from "./components/ProfileSidebar";
import { getCurrentUser } from "../../lib/auth/getCurrentUser";
import Link from "next/link";

export default async function ProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className=" grid grid-cols-1 justify-start">
        <p className="text-xl text-white text-center mt-10 w-fit p-2 bg-blue-600 border rounded-xl mx-auto">Please Login to view your Profile.</p>
        <p className="text-xl text-center mt-2">
          <Link
          href="/login?redirect=/profile"
            className="text-2xl border rounded-xl bg-yellow-300 w-fit mx-auto pr-2 pl-2">
          Login
          </Link>
        </p>
      </div>
    );
  }

  return (
    <section className="flex bg-[#082d50] min-h-screen">
      <ProfileSidebar />

      <main className="flex-1">
        <div className="mb-10  text-left bg-[#082d50] border-b-3 border-[#4169e1] mt-3">
          <div className="text-[#fff]">
            <span className="text-2xl pl-3">Welcome</span>
            <span className="text-2xl"> {user.firstName}</span>
          </div>

          <p className="text-xs text-[#fff] pl-3 mb-2">
            Manage your Cardboard Hideout Account
          </p>
        </div>

        <div className="flex justify-center">{children}</div>
      </main>
    </section>
  );
}
