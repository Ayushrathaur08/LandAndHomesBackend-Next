// import express from "express";
// import { saveUserDetails } from "../controller/userController.js";

// const router = express.Router();

// router.post("/user-details", saveUserDetails);

// export default router;
import express from "express";
import { 
  saveUserDetails, 
  fetchAllUsers, 
  fetchUserById 
} from "../controller/userController.js";

const router = express.Router();

// ✅ Save user details
router.post("/user-details", saveUserDetails);

// ✅ Fetch all users
router.get("/user-details", fetchAllUsers);

// ✅ Fetch user by ID
router.get("/user-details/:id", fetchUserById);

export default router;
