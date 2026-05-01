import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddMember from "./pages/AddMember";
import AddProject from "./pages/AddProject";
import ProjectDetails from "./pages/ProjectDetails";
import MemberList from "./components/MemberList";
import ProjectList from "./components/ProjectList";
import AssignTask from "./components/AssignTask";
import ProtectedRoute from "./components/ProtectedRoute";
import MemberTasks from "./pages/MemberTasks";

const App = () => {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />

          <Route path="add-member" element={<AddMember />} />
          <Route path="members" element={<MemberList />} />

          <Route path="add-project" element={<AddProject />} />
          <Route path="projects" element={<ProjectList />} />
          <Route path="member/:id" element={<MemberTasks />} />
          <Route path="projects/:id" element={<ProjectDetails />} />
          <Route path="projects/:id/assign-task" element={<AssignTask />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
