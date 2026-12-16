import type { Metadata } from "next";
export const metadata: Metadata = { title: "ABHISHEK PATH", description: "Laboratory Management System" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body style={{fontFamily:"Arial, sans-serif",margin:0,padding:24}}>{children}</body></html>;
}
