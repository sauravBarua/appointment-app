// import Footer from "@/components/layout/footer";
import { Footer } from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default CommonLayout;
