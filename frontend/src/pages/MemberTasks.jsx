import { useParams } from "react-router-dom";
import { useContext } from "react";
import AppContext from "../context/AppContext";
import axios from "axios";
import { toast } from "react-hot-toast";

const MemberTasks = () => {
  const { id } = useParams();
  const { projects, backendUrl, token, setProjects } = useContext(AppContext);

  const userProjects = projects.filter((p) => p.members.includes(id));

  const markComplete = async (taskId) => {
    try {
      const { data } = await axios.put(
        `${backendUrl}/project/task/${taskId}/complete`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (data.success) {
        toast.success("Task completed");

        setProjects((prev) =>
          prev.map((proj) => ({
            ...proj,
            tasks: proj.tasks.map((t) =>
              t._id === taskId ? { ...t, status: "Completed" } : t,
            ),
          })),
        );
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error updating task");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Assigned Tasks</h2>

      <div className="grid gap-4">
        {userProjects.length > 0 ? (
          userProjects.map((p) => (
            <div key={p._id} className="border p-4 rounded-lg shadow">
              <h3 className="font-semibold text-lg">{p.title}</h3>
              <p className="text-sm text-gray-500 mb-3">{p.description}</p>

              {p.tasks?.length > 0 ? (
                p.tasks.map((task) => (
                  <div
                    key={task._id}
                    className="border rounded-lg p-3 mb-3 bg-gray-50"
                  >
                    <p className="font-medium">{task.title}</p>

                    <p className="text-sm text-gray-500">
                      Assigned To: {task.assignedTo?.name || "N/A"}
                    </p>

                    <p className="text-sm mt-1">
                      Status: <span className="font-medium">{task.status}</span>
                    </p>

                    {task.status !== "Completed" && (
                      <button
                        onClick={() => markComplete(task._id)}
                        className="mt-2 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No tasks in this project</p>
              )}
            </div>
          ))
        ) : (
          <p>No tasks assigned</p>
        )}
      </div>
    </div>
  );
};

export default MemberTasks;
