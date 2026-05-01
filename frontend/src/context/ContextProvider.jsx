import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import AppContext from "./AppContext";
import { useNavigate } from "react-router-dom";

const ContextProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const [members, setMembers] = useState([]);
  const [projects, setProjects] = useState([]);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;

    const fetchData = async () => {
      try {
        const [membersRes, projectsRes] = await Promise.all([
          axios.get(`${backendUrl}/member`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${backendUrl}/project`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (membersRes.data.success) {
          setMembers(membersRes.data.members);
        }

        if (projectsRes.data.success) {
          setProjects(projectsRes.data.projects);
        }
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch data");
      }
    };

    fetchData();
  }, [token, backendUrl]);

  const value = {
    token,
    setToken,
    backendUrl,
    members,
    projects,
    navigate,
    setProjects,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default ContextProvider;
