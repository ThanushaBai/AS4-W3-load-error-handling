import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cover bg-center text-black"
        style={{ backgroundImage: "url('/bg.jpg')" }}
      >
        <div className="min-h-screen bg-white/70">
          {children}
        </div>
      </body>
    </html>
  );
}
