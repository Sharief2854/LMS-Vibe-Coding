import { Box, Toolbar } from "@mui/material";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";
import { Outlet } from "react-router-dom";


function AdminLayout() {
    return (
        <>
            <AdminNavbar />
            <AdminSidebar />

            <Box
                component="main"
                sx={{
                    ml: "250px",
                    p: 3,
                    mt:5
                }}
            >
               
                <Outlet/>
            </Box>
        </>
    );
}

export default AdminLayout;