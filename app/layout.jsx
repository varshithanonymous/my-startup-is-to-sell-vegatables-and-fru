import "./globals.css";

export const metadata = {
  title: "Harvestly",
  description: "Farm-Fresh Goodness, Delivered Fast",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
