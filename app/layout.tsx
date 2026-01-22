import "./globals.css";
import ClientLayout from "@/components/ClientLayout";


export const metadata = {
title: "Repo-lyzer",
description: "Analyze GitHub repositories like a pro",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="bg-slate-950 text-emerald-400 font-mono transition-colors">
<ClientLayout>{children}</ClientLayout>
</body>
</html>
);
}
