import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import AppContext from "../context/AppContext";

const AssignTask = () => {
  const { id } = useParams(); 
  const { backendUrl, token, navigate } = useContext(AppContext);

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    assignedTo: "",
    dueDate: "",
  });

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/project/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (data.success) {
          setProject(data.project);
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error("Failed to load project");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id, backendUrl, token]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setBtnLoading(true);

    try {
      const { data } = await axios.post(
        `${backendUrl}/project/${id}/task`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success("Task assigned successfully 🚀");

        setFormData({
          title: "",
          assignedTo: "",
          dueDate: "",
        });

        navigate(`/projects/${id}`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to assign task");
      console.log(error);
    } finally {
      setBtnLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[90vh] flex items-center justify-center text-lg font-medium">
        Loading...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-[90vh] flex items-center justify-center text-xl text-red-500">
        Project not found
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] bg-gray-50 p-6 flex justify-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Assign Task
          </h1>

          <p className="text-gray-500 mt-1">
            Project: {project.title}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">
              Task Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter task title"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Assign To
            </label>

            <select
              name="assignedTo"
              value={formData.assignedTo}
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select Member</option>

              {project.members?.map((member) => (
                <option key={member._id} value={member._id}>
                  {member.name} ({member.email})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Due Date
            </label>

            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={btnLoading}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-medium transition"
            >
              {btnLoading ? "Assigning..." : "Assign Task"}
            </button>

            <button
              type="button"
              onClick={() => navigate(`/projects/${id}`)}
              className="px-5 bg-gray-200 hover:bg-gray-300 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="mt-8 border-t pt-6">
          <h2 className="font-semibold text-gray-700 mb-3">
            Assigned Members
          </h2>

          <div className="space-y-2">
            {project.members?.map((member) => (
              <div
                key={member._id}
                className="border rounded-xl px-4 py-3 bg-gray-50"
              >
                <p className="font-medium">{member.name}</p>
                <p className="text-sm text-gray-500">
                  {member.email}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignTask;