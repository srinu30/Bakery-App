import React, { useState } from "react";
import { FaAnglesLeft } from "react-icons/fa6";
function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const handleToggle = () => {
    setCollapsed(!collapsed);
  };

  return (
    <>
      {/* Sidebar */}
      <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        <div className="sidebar-toggle" onClick={handleToggle}>
          <FaAnglesLeft size={24} color="#b85c38" />  
        </div>
        <nav>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#specials">Specials</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </aside>

      {/* Floating icon to reopen sidebar when collapsed */}
      {collapsed && (
        <div className="sidebar-show-icon" onClick={handleToggle}>
            <FaAnglesLeft size={24} color="#b85c38" />  
        </div>
      )}
    </>
  );
}

export default Sidebar;
