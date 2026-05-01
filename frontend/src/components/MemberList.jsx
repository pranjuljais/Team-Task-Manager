import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import AppContext from "../context/AppContext";

const MemberList = () => {
  const { members } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Members</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {members && members.filter(Boolean).length > 0 ? (
          members
            .filter(Boolean) 
            .map((member) => (
              <div
                key={member._id}
                onClick={() => navigate(`/member/${member._id}`)}
                className="cursor-pointer border rounded-xl p-4 shadow-md hover:shadow-lg hover:scale-[1.02] transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  {member.name}
                </h3>

                <p className="text-sm text-gray-600 mt-1">{member.email}</p>
              </div>
            ))
        ) : (
          <p className="text-gray-500">No members found</p>
        )}
      </div>
    </div>
  );
};

export default MemberList;
