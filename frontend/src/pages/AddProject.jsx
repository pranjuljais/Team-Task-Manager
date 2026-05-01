import { useState, useContext, useEffect, useRef } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import AppContext from "../context/AppContext";

const AddProject = () => {
  const { backendUrl, token, members, navigate } = useContext(AppContext);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    deadline: "",
    members: [],
  });

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
  }, []);

  const filteredMembers = members?.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMemberSelect = (memberObj) => {
    setFormData((prev) => {
      const alreadySelected = prev.members.includes(
        memberObj._id
      );

      return {
        ...prev,
        members: alreadySelected
          ? prev.members.filter(
              (id) => id !== memberObj._id
            )
          : [...prev.members, memberObj._id],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const { data } = await axios.post(
        `${backendUrl}/project`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success("Project created successfully 🚀");

        setFormData({
          title: "",
          description: "",
          deadline: "",
          members: [],
        });

        setSearch("");
        navigate("/projects");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to create project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] bg-gray-50 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white shadow-xl rounded-3xl p-8 space-y-6"
      >
       
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Create Project
          </h1>

          <p className="text-gray-500 mt-1">
            Add a new project and assign members
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Project Title
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter project title"
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        
        <div>
          <label className="block text-sm font-medium mb-2">
            Description
          </label>

          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Write project description..."
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          />
        </div>

       
        <div>
          <label className="block text-sm font-medium mb-2">
            Deadline
          </label>

          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            required
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        
        <div className="relative" ref={dropdownRef}>
          <label className="block text-sm font-medium mb-2">
            Assign Members
          </label>

          <div
            onClick={() =>
              setShowDropdown((prev) => !prev)
            }
            className="min-h-[52px] border rounded-xl px-3 py-2 cursor-pointer flex flex-wrap gap-2"
          >
            {formData.members.length > 0 ? (
              formData.members.map((id) => {
                const selectedUser = members.find(
                  (m) => m._id === id
                );

                return (
                  <span
                    key={id}
                    className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {selectedUser?.name}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMemberSelect(
                          selectedUser
                        );
                      }}
                      className="text-white"
                    >
                      ✕
                    </button>
                  </span>
                );
              })
            ) : (
              <span className="text-gray-400 text-sm mt-1">
                Select team members...
              </span>
            )}
          </div>

      
          {showDropdown && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white border rounded-2xl shadow-xl z-20 overflow-hidden">
            
              <input
                type="text"
                placeholder="Search members..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="w-full px-4 py-3 border-b outline-none"
              />

        
              <div className="max-h-56 overflow-y-auto">
                {filteredMembers?.length > 0 ? (
                  filteredMembers.map((m) => {
                    const selected =
                      formData.members.includes(
                        m._id
                      );

                    return (
                      <div
                        key={m._id}
                        onClick={() =>
                          handleMemberSelect(m)
                        }
                        className={`px-4 py-3 cursor-pointer flex justify-between items-center hover:bg-blue-50 ${
                          selected
                            ? "bg-blue-500 text-white hover:bg-blue-500"
                            : ""
                        }`}
                      >
                        <div>
                          <p className="font-medium">
                            {m.name}
                          </p>
                          <p className="text-xs opacity-80">
                            {m.email}
                          </p>
                        </div>

                        {selected && "✓"}
                      </div>
                    );
                  })
                ) : (
                  <p className="p-4 text-sm text-gray-400">
                    No members found
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

    
        <div className="flex gap-4 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-medium transition"
          >
            {loading
              ? "Creating..."
              : "Create Project"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="px-6 bg-gray-200 hover:bg-gray-300 rounded-xl"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProject;