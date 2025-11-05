import "./globals.css"

export const metadata = {
  title: "HistOn",
  description: "Historia dowódzców AK",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>
        
        <main>{children}</main>
      </body>
    </html>
  );
}
