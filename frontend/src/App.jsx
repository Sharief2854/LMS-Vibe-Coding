import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/common/LandingPage";
import Home from "./pages/common/Home";
import Login from "./pages/common/Login";
import Register from "./pages/common/Register";
import StudentDashboard from "./pages/student/StudentDashboard";
import TrainerDashboard from "./pages/trainer/TrainerDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLayout from "./pages/admin/AdminLayout";
import ManageTrainers from "./pages/admin/ManageTrainers";
import AddTrainer from "./pages/admin/AddTrainer";
import ManageCourses from "./pages/trainer/ManageCourses";
import AddCourse from "./pages/trainer/AddCourse";
import EditCourse from "./pages/trainer/EditCourse";
import CourseTopics from "./pages/trainer/CourseTopics";
import AddTopic from "./pages/trainer/AddTopic";
import StudentCourseDetails from "./pages/student/StudentCourseDetails";


function AppRoutes() {
  return (
    <Routes>
      {/* public routes */}
      <Route path="/" element={<LandingPage />}>
        <Route index element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={<AdminLayout />}
      >
        <Route index element={<AdminDashboard />} />
        <Route path="/admin/dashboard/manageTrainers" element={<ManageTrainers />} />
        <Route path="/admin/dashboard/addTrainer" element={<AddTrainer />} />
      </Route>

      <Route
        path="/trainer/dashboard"
        element={<TrainerDashboard />}
      >
        <Route
          index
          element={<ManageCourses />}
        />

        <Route
          path="/trainer/dashboard/courses"
          element={<ManageCourses />}
        />

        <Route
          path="/trainer/dashboard/courses/add"
          element={<AddCourse />}
        />

        <Route
          path="/trainer/dashboard/courses/edit/:id"
          element={<EditCourse />}
        />
        <Route
          path="/trainer/dashboard/courses/topic/:courseId"
          element={<CourseTopics />}
        />

      <Route  
          path="/trainer/dashboard/courses/:courseId/topics/add"
        element={<AddTopic/>}
      />
      
      </Route>

      



      {/* Student Routes */}
      <Route
        path="/student/dashboard"
        element={<StudentDashboard />}
      />

      <Route
        path="/student/courses/:courseId"
        element={<StudentCourseDetails />}
      />

    </Routes>
  );
}

export default AppRoutes;