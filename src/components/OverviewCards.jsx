import { Grid, Paper, Typography } from "@mui/material";

const OverviewCards = ({
  totalUsers,
  totalRevenue,
  totalOrders,
  avgGrowth,
}) => {
  const cards = [
    {
      title: "Users",
      value: totalUsers,
    },
    {
      title: "Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
    },
    {
      title: "Orders",
      value: totalOrders,
    },
    {
      title: "Growth",
      value: `${avgGrowth}%`,
    },
  ];

  return (
    <Grid
      container
      spacing={3}
      mb={4}
      className="overview-wrapper"
    >
      {cards.map((card, index) => (
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          key={index}
        >
          <Paper
            elevation={4}
            className="overview-card"
            sx={{
              p: 2.5,
              textAlign: "center",
              borderRadius: "18px",
              minHeight: "120px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                color: "#6b7280",
                fontWeight: 500,
                mb: 1,
              }}
            >
              {card.title}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: "#111827",
                fontSize: {
                  xs: "28px",
                  md: "34px",
                },
              }}
            >
              {card.value}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default OverviewCards;