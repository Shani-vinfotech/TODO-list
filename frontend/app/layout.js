import '../styles/globals.scss';

export const metadata = {
  title: 'TODO LIST',
  description: 'Todo app with inactivity auto-logout'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-4">
          {children}
          <footer className="text-center text-muted mt-6 mb-4">
            Developed by <strong>Shani Diwakar</strong>
          </footer>
        </div>
      </body>
    </html>
  );
}
