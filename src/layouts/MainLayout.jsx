import { Outlet } from "react-router-dom";
import Drawer from "../shared/components/Drawer";
import Topbar from "../shared/components/Topbar";

const MainLayout = () => {
  return (
    <div className="app-shell">
      <Topbar />
      <div className="layout">
        <Drawer />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
