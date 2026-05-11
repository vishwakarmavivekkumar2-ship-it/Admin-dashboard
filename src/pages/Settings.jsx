import {
  Box,
  Paper,
  Switch,
  Typography,
  FormControlLabel,
  Slider,
  Button,
} from "@mui/material";

import { useState } from "react";

const Settings = () => {
  const [performance, setPerformance] = useState(80);

  return (
    <Box>
      <Paper
        sx={{
          p: 4,
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <Typography
          variant="h5"
          mb={3}
          fontWeight="bold"
        >
          Settings
        </Typography>

        <FormControlLabel
          control={<Switch defaultChecked />}
          label="Enable Notifications"
        />

        <FormControlLabel
          control={<Switch />}
          label="Email Alerts"
        />

        {/* System Performance */}

        <Box mt={4}>
          <Typography
            mb={1}
            fontWeight="600"
          >
            System Performance : {performance}%
          </Typography>

          <Slider
            value={performance}
            onChange={(e, newValue) =>
              setPerformance(newValue)
            }
            color="success"
          />
        </Box>

        <Button
          variant="contained"
          sx={{
            mt: 4,
            px: 4,
            py: 1,
            borderRadius: "10px",
            textTransform: "none",
            fontWeight: "bold",
          }}
        >
          Save Settings
        </Button>
      </Paper>
    </Box>
  );
};

export default Settings;