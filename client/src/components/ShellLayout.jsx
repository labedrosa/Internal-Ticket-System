import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function ShellLayout({ children }) {
  return (
    <>
      {/* Navbar الأصلي (التصميم القديم) */}
      <div className="container">
        <Navbar />
      </div>

      {/* Sidebar + المحتوى */}
      <div className="appShell">
        <Sidebar />
        <div className="mainArea">
          {children}
        </div>
      </div>
    </>
  );
}
