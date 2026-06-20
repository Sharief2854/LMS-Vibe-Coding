import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import GroupsIcon from "@mui/icons-material/Groups";
import SchoolIcon from "@mui/icons-material/School";
import PersonIcon from "@mui/icons-material/Person";
import AdminLayout from "./AdminLayout";


function AdminDashboard() {
  const stats = [
    {
      title: "Total Trainers",
      count: 12,
      icon: <GroupsIcon sx={{ fontSize: 50 }} />,
    },
    {
      title: "Total Students",
      count: 250,
      icon: <SchoolIcon sx={{ fontSize: 50 }} />,
    },
    {
      title: "Admin Profile",
      count: "View",
      icon: <PersonIcon sx={{ fontSize: 50 }} />,
    },
  ];

  return (
    
      <Box>
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          Welcome Admin 👋
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Manage trainers, students, and monitor platform activity.
        </Typography>

        <Grid container spacing={3}>
          {stats.map((item, index) => (
            <Grid
              key={index}
              size={{ xs: 12, sm: 6, md: 4 }}
            >
              <Card
                sx={{
                  p: 2,
                  height: "100%",
                  textAlign: "center",
                }}
              >
                <CardContent>
                  {item.icon}

                  <Typography
                    variant="h4"
                    fontWeight="bold"
                    sx={{ mt: 2 }}
                  >
                    {item.count}
                  </Typography>

                  <Typography
                    color="text.secondary"
                  >
                    {item.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Recent Activity */}
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography
              variant="h6"
              gutterBottom
            >
              Recent Activity
            </Typography>

            <Typography>
              • New student registered.
            </Typography>

            <Typography>
              • Trainer account created.
            </Typography>

            <Typography>
              • Student profile updated.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    
  );
}

export default AdminDashboard;