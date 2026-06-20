import { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Typography,
  Button,
  Link,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import API from "../../api/API";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const[loading,setLoading]=useState(false);
  let navigate=useNavigate();


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await API.post("/auth/login", {
                email: formData.email,
                password: formData.password,
            });

            // Store Access Token
            localStorage.setItem(
                "token",
                response.data.accessToken
            );

            // Optional: Store User Data
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            alert(response.data.message);

            const role = response.data.user.role;
            console.log(role);

            if (role === "admin") {
                navigate("/admin/dashboard");   
            } else if (role === "trainer") {
                navigate("/trainer/dashboard");
            } else if (role === "student") {
                navigate("/student/dashboard");
            }
            
        } catch (error) {
            console.error(error);

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );
        } finally {
            setLoading(false);
        }
    };
  return (
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
        bgcolor: "#f5f5f5",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 450,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          fontWeight="bold"
        >
          Login
        </Typography>

        <Typography
          variant="body2"
          align="center"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Sign in to your account
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Box sx={{ textAlign: "right", mt: 1 }}>
            <Link
              component={RouterLink}
              to="/forgot-password"
              underline="hover"
            >
              Forgot Password?
            </Link>
          </Box>

            <Button
                fullWidth
                variant="contained"
                type="submit"
                disabled={loading}
                sx={{ mt: 3 }}
            >
                {loading ? "Logging In..." : "Login"}
            </Button>
        </form>

        <Typography
          align="center"
          sx={{ mt: 3 }}
        >
          Don't have an account?{" "}
          <Link
            component={RouterLink}
            to="/register"
            underline="hover"
          >
            Register
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;