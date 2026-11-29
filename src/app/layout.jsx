import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata = {
  title: "Afaf Alaa Nossier | Frontend Developer",
  description:
    "Portfolio of Afaf Alaa Nossier, a Frontend Developer building responsive web applications, dashboards, and AI-powered platforms with React.js and Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}