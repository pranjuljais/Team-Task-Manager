import express from "express";
import {
  adminLogin,
  newMember,
  memberLogin,
  memberList,
  memberSignup,
  adminSignup,
} from "../controllers/memberController.js";
import authAdmin from "../middleware/authAdmin.js";

const memberRoute = express.Router();
memberRoute.post("/signup", memberSignup);
memberRoute.post("/admin-signup", adminSignup);
memberRoute.post("/admin-login", adminLogin);
memberRoute.post("/login", memberLogin);
memberRoute.post("/new-member", authAdmin, newMember);
memberRoute.get("/", authAdmin, memberList);

export default memberRoute;
