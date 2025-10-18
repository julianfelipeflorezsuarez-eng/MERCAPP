import "./globals.css";
import { AuthProvider } from "src/context/AuthContext";
import { CartProvider } from "src/context/CartContext";
import Header from "src/components/Header";
import Footer from "src/components/Footer";

export const metadata = {
  title: "MercApp",
  description: "Sistema de gestión para supermercado",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-100 min-h-screen flex flex-col">
        <AuthProvider>
          <CartProvider>
            <Header />
            <main className="flex-grow p-6">{children}</main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}