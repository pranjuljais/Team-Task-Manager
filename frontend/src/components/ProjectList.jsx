import { useContext } from "react";
import AppContext from "../context/AppContext";

const ProjectList = () => {
  const { projects, navigate } = useContext(AppContext);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getDaysLeft = (deadline) => {
    const today = new Date();
    const end = new Date(deadline);

    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Expired";
    if (diffDays === 0) return "Due Today";
    return `${diffDays} days left`;
  };

  return (
    <div className="min-h-[90vh] bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Projects</h2>
          <p className="text-gray-500 mt-1">
            Manage and track all active projects
          </p>
        </div>

        <button
          onClick={() => navigate("/add-project")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl font-medium transition"
        >
          + Add Project
        </button>
      </div>

      {/* Empty State */}
      {projects?.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-md p-10 text-center">
          <p className="text-xl font-semibold text-gray-700">
            No Projects Found
          </p>
          <p className="text-gray-500 mt-2">
            Start by creating your first project.
          </p>

          <button
            onClick={() => navigate("/add-project")}
            className="mt-5 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl"
          >
            Create Project
          </button>
        </div>
      ) : (
        /* Cards */
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project._id}
              onClick={() => navigate(`/projects/${project._id}`)}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-5 cursor-pointer border border-gray-100"
            >
              {/* Title */}
              <div className="flex justify-between items-start gap-3">
                <h3 className="text-xl font-semibold text-gray-800 line-clamp-1">
                  {project.title}
                </h3>

                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                  Active
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mt-3 line-clamp-3 leading-6">
                {project.description}
              </p>

              {/* Footer */}
              <div className="mt-5 border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Deadline</span>
                  <span className="font-medium text-gray-700">
                    {formatDate(project.deadline)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Status</span>

                  <span
                    className={`font-medium ${
                      getDaysLeft(project.deadline) === "Expired"
                        ? "text-red-500"
                        : getDaysLeft(project.deadline) === "Due Today"
                          ? "text-orange-500"
                          : "text-green-600"
                    }`}
                  >
                    {getDaysLeft(project.deadline)}
                  </span>
                </div>

                <div className="pt-2">
                  <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-xl text-sm font-medium transition">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectList;
