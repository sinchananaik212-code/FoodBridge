import "./globals.css";
import Nav from "@/components/Nav";
import {AppProvider} from "@/context/AppContext";
export const metadata={title:"FoodBridge",description:"Rescue surplus food and connect it to NGOs"};
export default function Layout({children}){return(<html lang="en"><head>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700&display=swap"/></head>
<body><AppProvider><Nav/><main className="mx-auto max-w-6xl p-4 md:p-8">{children}</main></AppProvider></body></html>);}
