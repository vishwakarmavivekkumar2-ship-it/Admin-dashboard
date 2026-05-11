import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

const DataTable = ({ usersData }) => {
  return (
    <TableContainer
      component={Paper}
      elevation={4}
      sx={{
        borderRadius: "16px",
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>User</TableCell>
            <TableCell>Revenue</TableCell>
            <TableCell>Orders</TableCell>
            <TableCell>Growth</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {usersData.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>

              <TableCell>
                {row.name}
              </TableCell>

              <TableCell>
                ${row.revenue.toLocaleString()}
              </TableCell>

              <TableCell>
                {row.orders}
              </TableCell>

              <TableCell>
                {row.growth}%
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DataTable;