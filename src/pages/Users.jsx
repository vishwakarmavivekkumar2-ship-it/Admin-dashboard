import { Box, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

const columns = [
  { field: "id", headerName: "ID", width: 90 },

  { field: "name", headerName: "User", width: 180 },

  { field: "role", headerName: "Role", width: 220 },

  { field: "department", headerName: "Department", width: 220 },

  { field: "revenue", headerName: "Revenue", width: 180 },

  { field: "orders", headerName: "Orders", width: 150 },

  { field: "growth", headerName: "Growth", width: 150 },
];

const rows = [
  {
    id: 1,
    name: "Rahul",
    role: "Project Manager",
    department: "Management",
    revenue: "$15,000",
    orders: 220,
    growth: "25%",
  },

  {
    id: 2,
    name: "Vivek",
    role: "Frontend Developer",
    department: "Development",
    revenue: "$12,500",
    orders: 180,
    growth: "18%",
  },

  {
    id: 3,
    name: "Aman",
    role: "Backend Developer",
    department: "Server & API",
    revenue: "$10,000",
    orders: 140,
    growth: "12%",
  },
];

const Users = () => {
  return (
    <Box p={3}>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Users
      </Typography>

      <Box
        sx={{
          height: 600,
          width: "100%",
          backgroundColor: "#fff",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={5}
          rowsPerPageOptions={[5]}
        />
      </Box>
    </Box>
  );
};

export default Users;