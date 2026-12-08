import Link from "next/link";


export default function ProfileSidebar() {
  return (
    <aside className="w-40 border-r-3 border-[#4169e1] bg-[#082d50] text-center">
      <h2 className="text-xl text-[#fff] font-semibold underline mb-3">
        Account Menu
      </h2>

      <nav className="flex flex-col gap-2 text-[#fff]">
        <Link href="/profile">Account Overview</Link>
        <Link href="/profile/components/personal-info">Personal Info</Link>
        <Link href="/profile/components/addresses">My Addresses</Link>
        <Link href="/profile/components/orders">My Orders</Link>
        <Link href="/profile/components/wishlist">Wish List</Link>
      </nav>
    </aside>
  );
}