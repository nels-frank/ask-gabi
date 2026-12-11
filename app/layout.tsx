import type { Metadata } from "next";
import { Rethink_Sans } from 'next/font/google'
 
const geist = Rethink_Sans({
  subsets: ['latin'],
})

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Gabriel Obekpa | ASK GABI",
    template: "%s | ASK GABI",
  },
  description:
    "Nigerian professional footballer Gabriel Obekpa shares guidance and mentorship for young African footballers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
       className={geist.className}>{children}
      </body>
    </html>
  );
}
