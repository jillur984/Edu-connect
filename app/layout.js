import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { getCourses } from "@/queries/courses";
import { dbConnect } from "@/service/mongo";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const poppins = Inter({ subsets: ["latin"], variable: "--font-poppins" });

export const metadata = {
  title: "Educonnect Education-Center",
  description: "Travel || Learn || Knowledge || Virtue",
};

export default async function RootLayout({ children }) {
  const conn = await dbConnect();
  const courses = await getCourses();
  console.log("Hello courses",courses);
  // console.log("Hello connect", conn);
  return (
    <html lang="en">
      <body className={cn(inter.className, poppins.className)}>{children}</body>
      <Toaster richColors positioon="top-center" />
    </html>
  );
}
