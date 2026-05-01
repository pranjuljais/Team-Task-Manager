import { useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import AppContext from "../context/AppContext";

const AddMember = () => {
  const { backendUrl, token, navigate } = useContext(AppContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const onChangeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(
        `${backendUrl}/member/signup`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        toast.success("Member added successfully ");

        setFormData({
          name: "",
          email: "",
          password: "",
        });
        navigate("/members");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to add member");
    }
    setLoading(false);
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="max-w-md mx-auto mt-10 p-6 border rounded-xl shadow-lg flex flex-col gap-4"
    >
      <h2 className="text-xl font-semibold text-center">Add Member</h2>

      <div>
        <p>Name</p>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={onChangeHandler}
          required
          className="w-full border p-2 rounded mt-1"
        />
      </div>

      <div>
        <p>Email</p>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={onChangeHandler}
          required
          className="w-full border p-2 rounded mt-1"
        />
      </div>

      <div>
        <p>Password</p>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={onChangeHandler}
          required
          className="w-full border p-2 rounded mt-1"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
      >
        {loading ? "Adding..." : "Add Member"}
      </button>
    </form>
  );
};

export default AddMember;
