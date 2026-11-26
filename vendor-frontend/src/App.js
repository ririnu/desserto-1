import React, { useState } from "react";
import "./App.css";

import VendorNavbar from "./components/vendor/VendorNavbar";

import VendorDashboard from "./pages/vendor/VendorDashboard";
import MyProducts from "./pages/vendor/MyProducts";
import VendorOrders from "./pages/vendor/VendorOrders";
import SalesReports from "./pages/vendor/SalesReports";
import VendorMessages from "./pages/vendor/VendorMessages";
import ShippingManagement from "./pages/vendor/ShippingManagement";
import InventoryManagement from "./pages/vendor/InventoryManagement";
import VendorProfile from "./pages/vendor/VendorProfile";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const pages = {
    Dashboard: (
      <VendorDashboard onNavigate={setActivePage} />
    ),
    "My Products": <MyProducts />,
    Orders: <VendorOrders />,
    "Sales & Reports": <SalesReports />,
    Messages: <VendorMessages />,
    Shipping: <ShippingManagement />,
    Inventory: <InventoryManagement />,
    Profile: <VendorProfile />,
  };

  return (
    <div className="App">
      <VendorNavbar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      {pages[activePage] || pages.Dashboard}
    </div>
  );
}

export default App;