import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import About from "./components/About";
import Resume from "./components/Resume";
import Projects from "./components/Projects";
import Blog from "./components/Blog";
import Contact from "./components/Contact";

function App() {
  const [activePage, setActivePage] = useState("about");

  const renderPage = () => {
    switch (activePage) {
      case "about":
        return <About />;
      case "resume":
        return <Resume />;
      case "projects":
        return <Projects />;
      case "blog":
        return <Blog />;
      case "contact":
        return <Contact />;
      default:
        return <About />;
    }
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">

        {/* LEFT SIDEBAR */}
        <Sidebar />

        {/* RIGHT MAIN CONTENT */}
        <div className="main-content">

          {/* TOP RIGHT NAVBAR */}
          <Navbar activePage={activePage} setActivePage={setActivePage} />

          {/* PAGE CONTENT */}
          <div className="page-content">
            {renderPage()}
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;