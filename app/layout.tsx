import "./globals.css";
import "./app.css";
import HeaderServer from "./components/HeaderServer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <HeaderServer />
        <main
          style={{
            backgroundColor: "transparent",
            minHeight: "100vh",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}