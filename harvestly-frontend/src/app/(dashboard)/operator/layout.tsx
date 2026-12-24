

import { requireRole } from "@/lib/core/server";
import { redirect } from "next/navigation";

const OperatorLayout = async ({ children }: { children: React.ReactNode }) => {
    const session = await requireRole("operator");

    if (!session.user.isVerified) {
        redirect("/verification-pending");
    }

    return children;
};

export default OperatorLayout;
