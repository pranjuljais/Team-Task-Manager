import jwt from "jsonwebtoken";

const generateTokenForMember = (user) => {
  return jwt.sign(
    {
      id: member._id,
      isAdmin: false, // ✅ add this
    },
    process.env.JWT_SECRET,
  );
};

export { generateTokenForMember };
