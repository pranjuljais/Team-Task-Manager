import React, { useContext } from "react";
import AppContext from "../context/AppContext";

const Dashboard = () => {
  const { member, projects } = useContext(AppContext);

  const projectList = projects || [];

  const totalMembers = member?.length || 0;
  const totalProjects = projectList.length;
  const activeProjects = projectList.filter(
    (p) => new Date(p.deadline) > new Date(),
  ).length;

  return (
    <div className="flex flex-col gap-6">
   
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Members" value={totalMembers} />
        <Card title="Total Projects" value={totalProjects} />
        <Card title="Active Projects" value={activeProjects} />
        <Card title="Completed" value={totalProjects - activeProjects} />
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>

        <ul className="space-y-2 text-sm text-gray-600">
          {projectList.slice(0, 5).map((p, i) => (
            <li key={i} className="border-b pb-2">
              📁 <span className="font-medium">{p.title}</span> created
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Projects</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projectList.slice(0, 6).map((p) => (
            <div
              key={p._id}
              className="border rounded-lg p-4 hover:shadow-md transition"
            >
              <h3 className="font-semibold text-gray-800">{p.title}</h3>
              <p className="text-sm text-gray-500 mt-1">
                Deadline: {new Date(p.deadline).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4 text-red-500">
          Upcoming Deadlines
        </h2>

        <ul className="space-y-2 text-sm">
          {projectList
            .filter(
              (p) =>
                new Date(p.deadline) - new Date() < 3 * 24 * 60 * 60 * 1000,
            )
            .map((p) => (
              <li key={p._id} className="flex justify-between border-b pb-2">
                <span>{p.title}</span>
                <span className="text-red-500">
                  {new Date(p.deadline).toLocaleDateString()}
                </span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

const Card = ({ title, value }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold mt-1 text-blue-600">{value}</h2>
    </div>
  );
};

export default Dashboard;
