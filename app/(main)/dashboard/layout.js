import { ClerkProvider } from "@clerk/nextjs";
import { BarLoader } from "react-spinners";

export default function DashboardLayout({ children }) {
  return (
    <ClerkProvider>
      <div className="min-h-screen flex flex-col">
        <BarLoader color="#36d7b7" width={"100%"} height={4} />
        <main className="flex-1">{children}</main>
      </div>
    </ClerkProvider>
  );
}
