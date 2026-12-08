
import { getCurrentUser } from "../../../../lib/auth/getCurrentUser";

export default async function Status() {
    const user = await getCurrentUser();

    // Check whether a user is logged in
    if (!user) {
        return null;
    }

    const currentStatus = user.accountStatus;

    const renderStatus = (currentStatus: string) => {
        switch (currentStatus) {
            case 'active':
                return <p className="text-[#228b22] font-semibold">Active</p>;
            case 'inactive':
                return <p className="text-[#ffd700] font-semibold">Inactive</p>;
            case 'suspended':
                return <p className="text-[#ff0000] font-semibold">Suspended</p>;
            case 'pending':
                return <p className="text-[#4169e1] font-semibold">Pending</p>;
            default:
                return null;
        }
    };

    return (
        <main>
            {renderStatus(currentStatus)}
        </main>
    );
}
