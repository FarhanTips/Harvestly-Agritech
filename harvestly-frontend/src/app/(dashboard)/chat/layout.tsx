import { redirect } from "next/navigation";
import { getSession } from "@/lib/core/server";

const ChatLayout = async ({ children }: { children: React.ReactNode }) => {
    const session = await getSession();
    if (!session) redirect("/sign-in");

    return children;
};

export default ChatLayout;
