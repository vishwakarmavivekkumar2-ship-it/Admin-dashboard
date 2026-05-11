import { Box } from "@mui/material";
import OverviewCards from "../components/OverviewCards";
import AnalyticsChart from "../components/AnalyticsChart";
import DataTable from "../components/DataTable";

const Dashboard = () => {
  // Main Dashboard Data
  const usersData = [
    {
      id: 1,
      name: "Rahul",
      revenue: 15000,
      orders: 220,
      growth: 25,
    },
    {
      id: 2,
      name: "Vivek",
      revenue: 12500,
      orders: 180,
      growth: 18,
    },
    {
      id: 3,
      name: "Aman",
      revenue: 10000,
      orders: 140,
      growth: 12,
    },
  ];

  // Dynamic Calculations
  const totalUsers = usersData.length;

  const totalRevenue = usersData.reduce(
    (acc, user) => acc + user.revenue,
    0
  );

  const totalOrders = usersData.reduce(
    (acc, user) => acc + user.orders,
    0
  );

  const avgGrowth = Math.round(
    usersData.reduce(
      (acc, user) => acc + user.growth,
      0
    ) / usersData.length
  );

  return (
    <Box p={3}>
      {/* Analytics Cards */}
      <OverviewCards
        totalUsers={totalUsers}
        totalRevenue={totalRevenue}
        totalOrders={totalOrders}
        avgGrowth={avgGrowth}
      />

      {/* Revenue Graph */}
      <AnalyticsChart usersData={usersData} />

      {/* Users Table */}
      <DataTable usersData={usersData} />
    </Box>
  );
};

export default Dashboard;