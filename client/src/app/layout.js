import "./globals.css";
import { Inter, Noto_Serif, Vazirmatn } from "next/font/google";

const inter = Inter({
    variable: "--next-font-inter",
    subsets: ["latin"],
});

const notoSerif = Noto_Serif({
    variable: "--next-font-noto-serif",
    subsets: ["latin"],
});

const vazirmatn = Vazirmatn({
    variable: "--next-font-vazirmatn",
    subsets: ["arabic"],
});

export const metadata = {
    title: "Green World",
    description: "Green World is a small startup based in Finland. and it's plan is to make reforestation cheaper and easier than the traditional one",
};

export default function RootLayout({ children }) {

    return (
        <html className={`${inter.variable} ${notoSerif.variable} ${vazirmatn.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">
                {children}
            </body>
        </html>
    )
};
