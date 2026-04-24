import Footer from './Footer';
import Navbar from './Navbar';

export default function AppLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="page-shell">{children}</main>
      <Footer />
    </>
  );
}
