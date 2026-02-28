"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Header, Footer } from "@/components";
import "./globals.css";

export default function RootLayout({
 children,
}: {
 children: React.ReactNode;
}) {

 return (
   <html>
     <body>
       <QueryClientProvider client={queryClient}>
         <Header />
         <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
           {children}
         </main>
         <Footer />
       </QueryClientProvider>
     </body>
   </html>
 );
}