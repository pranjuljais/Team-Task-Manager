import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import AppContext from "../context/AppContext";

const ProjectDetails = () => {
  const { id } = useParams();
  const { backendUrl, token, navigate } = useContext(AppContext);

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  useEffect(() => {
    let ignore = false;

    const loadProject = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/project/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (ignore) return;

        if (data.success) {
          setProject(data.project);
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        if (!ignore) {
          toast.error("Failed to load project");
          console.log(error);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    queueMicrotask(loadProject);

    return () => {
      ignore = true;
    };
  }, [id, backendUrl, token]);

  if (loading) {
    return (
      <div className="min-h-[90vh] flex items-center justify-center text-lg font-medium">
        Loading project details...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-[90vh] flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 text-xl font-semibold">Project not found</p>

        <button
          onClick={() => navigate("/projects")}
          className="bg-blue-500 text-white px-5 py-2 rounded-xl"
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] bg-gray-50 p-6 flex justify-center">
      <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl p-8">
        <div className="flex justify-between items-start gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {project.title}
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Created: {formatDate(project.createdAt)}
            </p>
          </div>

          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => navigate(`/projects/${id}/assign-task`)}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl"
            >
              Assign Task
            </button>

            <button
              onClick={() => navigate("/projects")}
              className="bg-gray-200 px-4 py-2 rounded-xl"
            >
              Back
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-gray-50 rounded-2xl p-5">
            <h2 className="text-lg font-semibold mb-3">Description</h2>

            <p className="text-gray-600 whitespace-pre-line leading-7">
              {project.description}
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-5">
            <h2 className="text-lg font-semibold mb-3">Deadline</h2>

            <p className="text-red-500 font-semibold">
              {formatDate(project.deadline)}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">Assigned Members</h2>

          {project.members?.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {project.members.map((member) => (
                <div
                  key={member._id}
                  className="border rounded-xl p-4 bg-gray-50"
                >
                  <p className="font-semibold">{member.name}</p>

                  <p className="text-sm text-gray-500 mt-1">{member.email}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No members assigned</p>
          )}
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">Tasks</h2>

          {project.tasks?.length > 0 ? (
            <div className="space-y-4">
              {project.tasks.map((task) => (
                <div
                  key={task._id}
                  className="border rounded-xl p-4 flex justify-between flex-wrap gap-3"
                >
                  <div>
                    <p className="font-semibold">{task.title}</p>

                    <p className="text-sm text-gray-500 mt-1">
                      Assigned To:
                      {task.assignedTo.name}
                    </p>
                  </div>

                  <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm">
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No tasks assigned yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
