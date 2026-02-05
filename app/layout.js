import "./globals.css";

export const metadata = {
  title: "Memoir",
  description: "A calm space for sharing memories."
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className="bg-warm-sand text-warm-ink antialiased">
        {children}
      </body>
    </html>
  );
}
