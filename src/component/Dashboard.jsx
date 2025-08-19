import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Table,
  Navbar,
  Nav,
  Spinner,
  Button,
} from "react-bootstrap";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "../App.css";
import { getCryptoPrices } from "./api";

function Dashboard() {
  const [prices, setPrices] = useState(null);

  useEffect(() => {
    const fetchPrices = async () => {
      const data = await getCryptoPrices();
      setPrices(data);
    };
    fetchPrices();
  }, []);

  if (!prices) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" />
      </div>
    );
  }

  const portfolio = {
    bitcoin: 0.5,
    ethereum: 5,
  };

  const portfolioValue = Object.entries(portfolio).reduce(
    (total, [coin, amount]) => total + prices[coin].usd * amount,
    0
  );

  const portfolioChange24h = Object.entries(portfolio).reduce(
    (total, [coin, amount]) =>
      total + (prices[coin].usd_24h_change / 100) * prices[coin].usd * amount,
    0
  );

  const btcData = [
    { day: "Mon", price: 30000 },
    { day: "Tue", price: 31000 },
    { day: "Wed", price: 32000 },
    { day: "Thu", price: 31500 },
    { day: "Fri", price: 32500 },
    { day: "Sat", price: 33000 },
    { day: "Sun", price: 34000 },
  ];

  const portfolioData = [
    { name: "BTC", value: 50 },
    { name: "ETH", value: 30 },
    { name: "Other", value: 20 },
  ];

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">CryptoDash</h2>
        <nav aria-label="Sidebar navigation">
          <ul className="menu">
            <li><a href="#" className="active">Dashboard</a></li>
            <li><a href="#">Markets</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">Settings</a></li>
            <li>
              <a href="#" className="active1">
                Portfolio Value = ${portfolioValue.toLocaleString()}
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Navbar */}
        <Navbar expand="lg" className="shadow-sm navbar-custom">
          <Navbar.Brand className="logonav" href="#">CryptoDash</Navbar.Brand>
          <Nav className="ms-auto">
              <Button className="blinl">
              <Nav.Link className="link" href="#">
                Profile
              </Nav.Link>
            </Button>
            <Button className="b2linl">
              <Nav.Link className="link" href="#">
                Logout
              </Nav.Link>
            </Button>
          </Nav>
        </Navbar>

        <Container fluid className="mt-4 p-0">
          {/* KPI Cards */}
          <div className="kpi-container d-flex flex-wrap gap-3">
            <Card className="kpi-card1 text-white">
              <Card.Body className="cardbody">
                <Card.Title>BTC Price</Card.Title>
                <h3>${prices.bitcoin.usd.toLocaleString()}</h3>
                <small className={prices.bitcoin.usd_24h_change >= 0 ? "text-success" : "text-danger"}>
                  {prices.bitcoin.usd_24h_change.toFixed(2)}% today
                </small>
              </Card.Body>
            </Card>

            <Card className="kpi-card2 bg-success text-white">
              <Card.Body className="cardbody">
                <Card.Title>ETH Price</Card.Title>
                <h3>${prices.ethereum.usd.toLocaleString()}</h3>
                <small className={prices.ethereum.usd_24h_change >= 0 ? "text-success" : "text-danger"}>
                  {prices.ethereum.usd_24h_change.toFixed(2)}% today
                </small>
              </Card.Body>
            </Card>

            <Card className="kpi-card3 bg-warning text-dark">
              <Card.Body className="cardbody">
                <Card.Title>Portfolio Value</Card.Title>
                <h3>${portfolioValue.toLocaleString()}</h3>
                <small className="text-success">+5.7% this week</small>
              </Card.Body>
            </Card>

            <Card className="kpi-card4 bg-danger text-white">
              <Card.Body className="cardbody">
                <Card.Title>24h Change</Card.Title>
                <h3 className={portfolioChange24h >= 0 ? "text-success" : "text-danger"}>
                  ${portfolioChange24h.toFixed(2)}
                </h3>
                <small className={portfolioChange24h >= 0 ? "text-success" : "text-danger"}>
                  {((portfolioChange24h / portfolioValue) * 100).toFixed(2)}% overall
                </small>
              </Card.Body>
            </Card>
          </div>

          {/* Charts */}
          <div className="content-container mt-5">
            <div className="chart-row d-flex gap-3 flex-wrap">
              {/* Line Chart */}
              <Card className="chart-card limited-width">
                <Card.Body>
                  <Card.Title className="title">BTC 7-Day Price</Card.Title>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={btcData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                      <defs>
                        <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="4 4" stroke="#ccc" />
                      <XAxis dataKey="day" tick={{ fill: "#666", fontSize: 14 }} />
                      <YAxis tick={{ fill: "#666", fontSize: 14 }} />
                      <Tooltip contentStyle={{ backgroundColor: "#222", borderRadius: "8px", color: "#fff" }} labelStyle={{ color: "#aaa" }} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke="url(#lineGradient)"
                        strokeWidth={3}
                        dot={{ r: 6, fill: "#82ca9d", stroke: "#8884d8", strokeWidth: 2 }}
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Card.Body>
              </Card>

              {/* Pie Chart */}
              <Card className="chart-card limited-width">
                <Card.Body>
                  <Card.Title className="title">Portfolio Distribution</Card.Title>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={portfolioData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={50} // Donut
                        outerRadius={80}
                        paddingAngle={5}
                        label
                      >
                        {portfolioData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="#fff" strokeWidth={2}/>
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: "#f5a0a0ff", borderRadius: "8px", color: "#fff" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </Card.Body>
              </Card>
            </div>
          </div>

          {/* Table */}
          <div className="table-wrapper mt-4">
            <Card>
              <Card.Body>
                <Card.Title className="title1">Market Overview</Card.Title>
                <Table hover responsive className="custom-table full-width mt-3">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Coin</th>
                      <th>Price</th>
                      <th>24h Change</th>
                      <th>Volume</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(prices).map(([coin, info], index) => (
                      <tr key={coin}>
                        <td>{index + 1}</td>
                        <td>
                          <span className={coin === "ethereum" ? "coin-icon2" : "coin-icon"}>
                            <h6 className="BE">BTC</h6>
                          </span>
                          {coin === "bitcoin" ? "Bitcoin" : "Ethereum"}
                        </td>
                        <td>${info.usd.toLocaleString()}</td>
                        <td className={info.usd_24h_change >= 0 ? "text-success" : "text-danger"}>
                          {info.usd_24h_change.toFixed(2)}%
                        </td>
                        <td>$1.2B</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default Dashboard;