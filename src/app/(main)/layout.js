import Footer from "../../components/layout/footer/Footer";
import Header from "../../components/layout/Header";

function MainLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}

export default MainLayout;
