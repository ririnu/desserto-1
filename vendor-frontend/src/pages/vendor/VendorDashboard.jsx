import React from "react";

function VendorDashboard({ onNavigate }) {

  const stats = [
    {
      title: "Total Orders",
      value: "128",
      change: "↗ +12%",
      icon: "🛒",
      bg: "#FCE0EF",
      color: "#E91E78",
    },
    {
      title: "Total Sales",
      value: "LKR 48,600",
      change: "↗ +18%",
      icon: "🪙",
      bg: "#FFF0DC",
      color: "#D78A16",
    },
    {
      title: "Total Products",
      value: "32",
      change: "↗ +4 new",
      icon: "📦",
      bg: "#F0E3FF",
      color: "#8B45D5",
    },
    {
      title: "Avg. Rating",
      value: "4.8 ⭐",
      change: "56 reviews",
      icon: "⭐",
      bg: "#E0F8E8",
      color: "#19A44A",
    },
  ];

  const actions = [
    {
      title: "Add Product",
      icon: "➕",
      bg: "#FCE0EF",
      color: "#D91E75",
      page: "My Products",
    },
    {
      title: "Manage Offers",
      icon: "🏷️",
      bg: "#F0E3FF",
      color: "#8B45D5",
      page: "My Products",
    },
    {
      title: "Update Stock",
      icon: "📦",
      bg: "#FFF0DC",
      color: "#D78A16",
      page: "Inventory",
    },
    {
      title: "Promote Products",
      icon: "📢",
      bg: "#DFF8EF",
      color: "#159B83",
      page: "My Products",
    },
  ];

  const orders = [
    {
      id: "#ORD1284",
      product: "Chocolate Cake ×1",
      amount: "LKR 1,200",
      status: "Completed",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=120&h=100&fit=crop",
    },
    {
      id: "#ORD1283",
      product: "Vanilla Cupcake ×4",
      amount: "LKR 1,600",
      status: "Preparing",
      image:
        "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=120&h=100&fit=crop",
    },
    {
      id: "#ORD1282",
      product: "Choco Chip Cookie ×6",
      amount: "LKR 1,800",
      status: "Pending",
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=120&h=100&fit=crop",
    },
  ];

  const products = [
    {
      name: "Chocolate Cake",
      category: "Cakes",
      price: "LKR 1,200",
      stock: 12,
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100&h=85&fit=crop",
    },
    {
      name: "Vanilla Cupcake",
      category: "Cupcakes",
      price: "LKR 400",
      stock: 36,
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=100&h=85&fit=crop",
    },
    {
      name: "Choco Chip Cookie",
      category: "Cookies",
      price: "LKR 300",
      stock: 50,
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=100&h=85&fit=crop",
    },
  ];

  const topProducts = [
    {
      name: "Chocolate Cake",
      sold: "42 sold",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=220&fit=crop",
    },
    {
      name: "Vanilla Cupcake",
      sold: "36 sold",
      image:
        "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=300&h=220&fit=crop",
    },
    {
      name: "Choco Chip Cookie",
      sold: "28 sold",
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=220&fit=crop",
    },
  ];

  const salesPoints = [
    [0, 125],
    [75, 105],
    [150, 112],
    [225, 75],
    [300, 105],
    [375, 75],
    [450, 58],
    [525, 78],
    [600, 42],
    [675, 38],
    [750, 12],
  ];

  const chartLine = salesPoints
    .map((point) => point.join(","))
    .join(" ");

  const chartArea = `0,155 ${chartLine} 750,155`;

  const navigate = (page) => {
    if (typeof onNavigate === "function") {
      onNavigate(page);
    }
  };

  return (
    <div className="deserto-dashboard">

      <style>{`

        .deserto-dashboard {
          background: #FFF0F6;
          min-height: 100vh;
          font-family: 'Segoe UI', sans-serif;
          color: #42142C;
          padding-bottom: 35px;
        }

        /* PROFESSIONAL BAKERY BANNER */

        .dashboard-banner {
          min-height: 210px;
          padding: 30px 5%;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;

          background:
            linear-gradient(
              90deg,
              rgba(255, 229, 240, 0.99) 0%,
              rgba(255, 229, 240, 0.94) 34%,
              rgba(255, 229, 240, 0.35) 65%,
              rgba(255, 229, 240, 0.05) 100%
            ),
            url("https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1600&auto=format&fit=crop");

          background-size: cover;
          background-position: center;
          border-bottom: 1px solid #F8C8D8;
        }

        .banner-text {
          position: relative;
          z-index: 2;
          width: 48%;
        }

        .banner-text h1 {
          color: #831344;
          font-size: 36px;
          line-height: 1.15;
          margin: 0 0 12px;
          font-weight: 800;
        }

        .banner-text p {
          color: #63304A;
          font-size: 17px;
          margin: 0;
          max-width: 420px;
          line-height: 1.5;
        }

        /* DASHBOARD CONTENT */

        .dashboard-content {
          padding: 12px 3%;
        }

        /* STATISTICS */

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 16px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 18px;
          min-height: 100px;
          border-radius: 20px;
          border: 1px solid #F9C8DD;
          transition: transform .2s;
        }

        .stat-card:hover {
          transform: translateY(-3px);
        }

        .stat-icon {
          width: 65px;
          height: 65px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          flex-shrink: 0;
        }

        .stat-title {
          font-size: 14px;
          font-weight: 600;
          margin: 0 0 7px;
        }

        .stat-value {
          font-size: 25px;
          font-weight: 800;
          margin: 0;
          color: #38132B;
        }

        .stat-change {
          font-size: 12px;
          font-weight: 700;
          margin: 5px 0 0;
        }

        /* MAIN GRID */

        .main-grid {
          display: grid;
          grid-template-columns: .95fr 1.55fr 1.25fr;
          gap: 16px;
          margin-bottom: 16px;
        }

        .section-card {
          background: white;
          border: 1px solid #F9D5E5;
          border-radius: 23px;
          padding: 20px;
          box-shadow: 0 5px 20px rgba(201,79,114,.07);
          min-width: 0;
        }

        .section-title {
          color: #50152F;
          font-size: 21px;
          font-weight: 800;
          margin: 0 0 17px;
        }

        /* QUICK ACTIONS */

        .quick-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .quick-action {
          border: none;
          border-radius: 17px;
          min-height: 105px;
          padding: 12px;
          cursor: pointer;
          transition: transform .2s, box-shadow .2s;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .quick-action:hover {
          transform: translateY(-4px);
          box-shadow: 0 6px 15px rgba(201,79,114,.15);
        }

        .quick-icon {
          font-size: 29px;
        }

        .quick-action strong {
          font-size: 14px;
        }

        /* SALES CHART */

        .chart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }

        .chart-switch {
          display: flex;
          background: #F9E8F1;
          border-radius: 30px;
          padding: 3px;
        }

        .chart-switch button {
          border: none;
          padding: 8px 17px;
          border-radius: 25px;
          cursor: pointer;
          background: transparent;
          color: #67334D;
          font-weight: 600;
        }

        .chart-switch button.selected {
          background: #E91E78;
          color: white;
        }

        .chart-svg {
          width: 100%;
          height: 190px;
          overflow: visible;
          margin-top: 12px;
        }

        /* RECENT ORDERS */

        .order-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px;
          border-bottom: 1px solid #F8E6EE;
          border-radius: 12px;
          margin-bottom: 4px;
        }

        .order-item img {
          width: 65px;
          height: 55px;
          object-fit: cover;
          border-radius: 12px;
          flex-shrink: 0;
        }

        .order-info {
          flex: 1;
          min-width: 0;
        }

        .order-info strong {
          font-size: 13px;
        }

        .order-info p {
          font-size: 11px;
          margin: 4px 0 0;
          color: #75576A;
        }

        .order-price {
          font-size: 12px;
          font-weight: 800;
          white-space: nowrap;
        }

        .status {
          font-size: 11px;
          padding: 7px 10px;
          border-radius: 20px;
          font-weight: 700;
          white-space: nowrap;
        }

        .status-completed {
          background: #DDF6E3;
          color: #16843B;
        }

        .status-preparing {
          background: #E0EEFF;
          color: #2473CB;
        }

        .status-pending {
          background: #FFF0D5;
          color: #BD7600;
        }

        /* BOTTOM GRID */

        .bottom-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 16px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .view-all {
          border: none;
          background: none;
          color: #E91E78;
          font-weight: 700;
          cursor: pointer;
          font-size: 14px;
        }

        /* PRODUCT TABLE */

        .product-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .product-table th {
          background: #FCE8F1;
          color: #791A43;
          padding: 12px 9px;
          font-size: 12px;
          white-space: nowrap;
        }

        .product-table td {
          padding: 8px 9px;
          border-bottom: 1px solid #F8E6EE;
          font-size: 12px;
        }

        .product-table img {
          width: 48px;
          height: 42px;
          object-fit: cover;
          border-radius: 9px;
          vertical-align: middle;
          margin-right: 7px;
        }

        .product-name {
          font-weight: 700;
          white-space: nowrap;
        }

        .category-badge {
          background: #FCE0EF;
          color: #A71D59;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 11px;
        }

        .active-badge {
          background: #E0F5E5;
          color: #17843A;
          padding: 6px 13px;
          border-radius: 20px;
          font-size: 11px;
        }

        .table-action {
          border: none;
          background: #FCE5F0;
          color: #C91C68;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          cursor: pointer;
          font-size: 15px;
          margin-right: 4px;
        }

        /* TOP SELLING PRODUCTS */

        .top-products {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .top-product {
          border: 1px solid #F8D3E4;
          border-radius: 16px;
          overflow: hidden;
          text-align: center;
          background: #FFF5F9;
        }

        .top-product img {
          width: 100%;
          height: 125px;
          object-fit: cover;
        }

        .top-product h4 {
          font-size: 12px;
          margin: 9px 3px 5px;
        }

        .top-product p {
          color: #D51D70;
          font-size: 12px;
          font-weight: 700;
          margin: 5px 0 12px;
        }

        /* TABLET RESPONSIVE */

        @media (max-width: 1050px) {

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .main-grid {
            grid-template-columns: 1fr 1fr;
          }

          .main-grid > :last-child {
            grid-column: 1 / -1;
          }

          .bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        /* MOBILE RESPONSIVE */

        @media (max-width: 650px) {

          .dashboard-banner {
            min-height: 170px;
            padding: 20px 5%;
            background-position: center;
          }

          .banner-text {
            width: 75%;
          }

          .banner-text h1 {
            font-size: 25px;
          }

          .banner-text p {
            font-size: 13px;
          }

          .dashboard-content {
            padding: 12px 3%;
          }

          .stats-grid {
            grid-template-columns: 1fr 1fr;
            gap: 9px;
          }

          .stat-card {
            padding: 12px;
            gap: 8px;
            min-height: 90px;
          }

          .stat-icon {
            width: 40px;
            height: 40px;
            font-size: 21px;
          }

          .stat-value {
            font-size: 18px;
          }

          .stat-title {
            font-size: 11px;
          }

          .stat-change {
            font-size: 10px;
          }

          .main-grid {
            grid-template-columns: 1fr;
          }

          .main-grid > :last-child {
            grid-column: auto;
          }

          .section-card {
            padding: 15px;
          }

          .section-title {
            font-size: 18px;
          }

          .top-products {
            grid-template-columns: repeat(3, 1fr);
          }

          .top-product img {
            height: 90px;
          }

          .product-table {
            min-width: 650px;
          }
        }

      `}</style>

      {/* WELCOME BANNER */}

      <section className="dashboard-banner">

        <div className="banner-text">

          <h1>
            Welcome Back,<br />
            Vendor! 👋
          </h1>

          <p>
            Manage your products, orders and grow
            your shop on DESERTO.
          </p>

        </div>

      </section>

      <div className="dashboard-content">

        {/* STATISTICS */}

        <div className="stats-grid">

          {stats.map((item, index) => (

            <div
              key={index}
              className="stat-card"
              style={{
                background: `linear-gradient(120deg, ${item.bg}, #FFFFFF)`,
              }}
            >

              <div
                className="stat-icon"
                style={{
                  background: item.bg,
                  color: item.color,
                }}
              >
                {item.icon}
              </div>

              <div>

                <p className="stat-title">
                  {item.title}
                </p>

                <h2 className="stat-value">
                  {item.value}
                </h2>

                <p
                  className="stat-change"
                  style={{ color: item.color }}
                >
                  {item.change}
                </p>

              </div>

            </div>

          ))}

        </div>

        {/* MAIN GRID */}

        <div className="main-grid">

          {/* QUICK ACTIONS */}

          <section className="section-card">

            <h2 className="section-title">
              Quick Actions
            </h2>

            <div className="quick-grid">

              {actions.map((action, index) => (

                <button
                  key={index}
                  className="quick-action"
                  style={{
                    background: action.bg,
                    color: action.color,
                  }}
                  onClick={() => navigate(action.page)}
                >

                  <span className="quick-icon">
                    {action.icon}
                  </span>

                  <strong>
                    {action.title}
                  </strong>

                </button>

              ))}

            </div>

          </section>

          {/* SALES OVERVIEW */}

          <section className="section-card">

            <div className="chart-header">

              <h2 className="section-title">
                Sales Overview
              </h2>

              <div className="chart-switch">

                <button className="selected">
                  Sales
                </button>

                <button onClick={() => navigate("Orders")}>
                  Orders
                </button>

              </div>

            </div>

            <svg
              className="chart-svg"
              viewBox="0 0 750 180"
              preserveAspectRatio="none"
            >

              <defs>

                <linearGradient
                  id="salesGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >

                  <stop
                    offset="0%"
                    stopColor="#ED2580"
                    stopOpacity="0.30"
                  />

                  <stop
                    offset="100%"
                    stopColor="#ED2580"
                    stopOpacity="0.02"
                  />

                </linearGradient>

              </defs>

              {[30, 70, 110, 150].map((y) => (

                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="750"
                  y2={y}
                  stroke="#F5DDE8"
                  strokeDasharray="4 5"
                />

              ))}

              <polygon
                points={chartArea}
                fill="url(#salesGradient)"
              />

              <polyline
                points={chartLine}
                fill="none"
                stroke="#E91E78"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {salesPoints.map((point, index) => (

                <circle
                  key={index}
                  cx={point[0]}
                  cy={point[1]}
                  r="6"
                  fill="#E91E78"
                  stroke="white"
                  strokeWidth="2"
                />

              ))}

            </svg>

            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                fontSize: "11px",
                color: "#76566A",
              }}
            >

              {[
                "Jan 5",
                "Jan 10",
                "Jan 15",
                "Jan 20",
                "Jan 25",
                "Jan 31",
              ].map((day) => (

                <span key={day}>
                  {day}
                </span>

              ))}

            </div>

          </section>

          {/* RECENT ORDERS */}

          <section className="section-card">

            <div className="section-heading">

              <h2 className="section-title">
                Recent Orders
              </h2>

              <button
                className="view-all"
                onClick={() => navigate("Orders")}
              >
                View All →
              </button>

            </div>

            {orders.map((order) => (

              <div
                key={order.id}
                className="order-item"
              >

                <img
                  src={order.image}
                  alt={order.product}
                />

                <div className="order-info">

                  <strong>
                    {order.id}
                  </strong>

                  <p>
                    {order.product}
                  </p>

                </div>

                <div
                  style={{
                    textAlign: "right",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: "8px",
                  }}
                >

                  <span className="order-price">
                    {order.amount}
                  </span>

                  <span
                    className={`status ${
                      order.status === "Completed"
                        ? "status-completed"
                        : order.status === "Preparing"
                        ? "status-preparing"
                        : "status-pending"
                    }`}
                  >
                    {order.status}
                  </span>

                </div>

              </div>

            ))}

          </section>

        </div>

        {/* BOTTOM GRID */}

        <div className="bottom-grid">

          {/* MY PRODUCTS */}

          <section className="section-card">

            <div className="section-heading">

              <h2 className="section-title">
                My Products (32)
              </h2>

              <button
                className="view-all"
                onClick={() => navigate("My Products")}
              >
                View All Products →
              </button>

            </div>

            <div style={{ overflowX: "auto" }}>

              <table className="product-table">

                <thead>

                  <tr>

                    {[
                      "Product",
                      "Category",
                      "Price",
                      "Stock",
                      "Status",
                      "Actions",
                    ].map((heading) => (

                      <th key={heading}>
                        {heading}
                      </th>

                    ))}

                  </tr>

                </thead>

                <tbody>

                  {products.map((product, index) => (

                    <tr key={index}>

                      <td>

                        <img
                          src={product.image}
                          alt={product.name}
                        />

                        <span className="product-name">
                          {product.name}
                        </span>

                      </td>

                      <td>

                        <span className="category-badge">
                          {product.category}
                        </span>

                      </td>

                      <td>
                        {product.price}
                      </td>

                      <td>
                        <b>{product.stock}</b>
                      </td>

                      <td>

                        <span className="active-badge">
                          {product.status}
                        </span>

                      </td>

                      <td>

                        <button
                          className="table-action"
                          title="Edit Product"
                          onClick={() => navigate("My Products")}
                        >
                          ✏️
                        </button>

                        <button
                          className="table-action"
                          title="Manage Products"
                          onClick={() => navigate("My Products")}
                        >
                          🗑️
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </section>

          {/* TOP SELLING PRODUCTS */}

          <section className="section-card">

            <h2 className="section-title">
              👑 Top Selling Products
            </h2>

            <div className="top-products">

              {topProducts.map((product, index) => (

                <div
                  className="top-product"
                  key={index}
                >

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <h4>
                    {product.name}
                  </h4>

                  <p>
                    🛒 {product.sold}
                  </p>

                </div>

              ))}

            </div>

          </section>

        </div>

      </div>

    </div>
  );
}

export default VendorDashboard;