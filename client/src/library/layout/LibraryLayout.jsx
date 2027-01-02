import { Outlet } from 'react-router-dom';
import LibrarySidebar from '@/library/layout/LibrarySidebar';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LibraryLayout = () => {
  return (
    <div className="fixed inset-0 flex h-screen w-full overflow-hidden bg-bg-base">
      <Navbar />
      <LibrarySidebar />
      <main
        id="library-main-scroll"
        className="relative h-full min-w-0 flex-1 overflow-y-auto pt-28"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-full w-full bg-linear-to-bl from-accent-rose/25 via-transparent to-transparent" />
        <div className="relative z-0 w-full p-4 md:p-6 lg:p-8">
          <Outlet />
        </div>

        <Footer />
      </main>
    </div>
  );
};

export default LibraryLayout;