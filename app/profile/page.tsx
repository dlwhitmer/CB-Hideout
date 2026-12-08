
import { getCurrentUser } from "../../lib/auth/getCurrentUser";
import { desc, count, eq, sql } from "drizzle-orm";
import { db } from "../../lib/db/db";
import { Orders, Wishlist, Cart } from "../../lib/db/schema";
import Status from "./components/status/page";
import BackButton from "../backButton";

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const recentOrders = await db
    .select()
    .from(Orders)
    .where(eq(Orders.userId, user.id))
    .orderBy(desc(Orders.orderDate))
    .limit(10);

  // Get wishlist count
  const wishlistCount = await db
    .select({ total: count() })
    .from(Wishlist)
    .where(eq(Wishlist.userId, user.id));

  // Get total cart quantity
  const cartCount = await db
    .select({
      total: sql<number>`coalesce(sum(${Cart.quantity}), 0)`,
    })
    .from(Cart)
    .where(eq(Cart.userId, user.id));

  return (
    <section className="flex flex-col  text-center">
      <div>
        <BackButton />

        <h2 className="text-2xl text-white font-bold">
          Account Overview
        </h2>

        <p className="text-base text-white font-semibold mb-3">
          Choose an option from the account
          <br />
          menu to manage your information.
        </p>

        <section className="grid grid-cols-[200px_220px] border-2">
          {/* LEFT COLUMN */}
          <div className="flex flex-col bg-[#f8f2d4] items-center h-fit">
            <div className="w-full border-b">
              <h2 className="text-sm font-semibold">Account Status</h2>
            </div>

            <div className="w-full border-b">
              <h2 className="text-sm font-semibold">Recent Orders</h2>
            </div>

            <div className="w-full border-b">
              <h2 className="text-sm font-semibold">
                Number of items in Wish List
              </h2>
            </div>

            <div className="w-full">
              <h2 className="text-sm font-semibold">
                Shopping Cart Summary
              </h2>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="border text-sm bg-[#f8f2d4]">
            <div className="w-full text-sm border-b">
              <Status />
            </div>

            <div className="w-full text-sm border-b">
              {recentOrders.length === 0 ? (
                <p className="text-gray-500">No recent orders found.</p>
              ) : (
                recentOrders.map((order) => (
                  <div key={order.id} className="p-3">
                    <p>Order Number: {order.orderNumber}</p>
                    <p>
                      Order Date: {order.orderDate.toLocaleDateString()}
                    </p>
                  </div>
                ))
              )}
            </div>

            <div className="w-full text-sm border-b">
              There are&nbsp;
              {wishlistCount[0].total} Items in the Wish List
            </div>

            <div className="w-full text-sm">
              There are&nbsp;
              {cartCount[0].total} Items in the Cart
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
