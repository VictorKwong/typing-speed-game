import './globals.css';

export const metadata = {
  title: "Typing Speed Game",
  description: "Test your typing speed and accuracy with easy-on-the-eyes theme",
};

export default function GameLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground font-sans p-4 transition-colors duration-300">
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-primary">Typing Speed Game ⌨️</h1>
          <p className="mt-2 text-gray-700 dark:text-gray-300">
            Test your typing speed and accuracy with a soft, readable theme
          </p>
        </header>

        <main className="w-full max-w-2xl">{children}</main>

        <footer className="mt-6 text-gray-500 text-sm">
          Made with ❤️ using Next.js
        </footer>
      </body>
    </html>
  );
}