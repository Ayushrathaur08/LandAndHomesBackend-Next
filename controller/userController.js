// import User from "../model/User.js";

// export const saveUserDetails = async (req, res) => {
//   try {
//     console.log("user details");
    
//     const { fullName, email, phone, city } = req.body;

//     // validation
//     if (!fullName || !phone || !city) {
//       return res.status(400).json({
//         success: false,
//         error: "Full name, phone and city are required",
//       });
//     }

//     // create user
//     const user = new User({ fullName, email, phone, city });
//     await user.save();

//     return res.status(201).json({ success: true, user });
//   } catch (err) {
//     console.error("Save user error:", err);

//     // handle duplicate phone error
//     // if (err.code === 11000) {
//     //   return res.status(400).json({
//     //     success: false,
//     //     error: "Phone number already exists",
//     //   });
//     // }

//     // send actual error message
//     return res.status(500).json({
//       success: false,
//       error: err.message || "Failed to save user details",
//     });
//   }
// };

// export const fetchProfileDetails= async(req,res)=>{
//   try{
//         const res= await axios('')
//   }catch(e){
//     console.error("Error in fetching data.")
//     return res.status(400).json({message:'Error in fetching data'})
//     process.exit(1)
//   }
// }
import User from "../model/User.js";

// ✅ Save user details
export const saveUserDetails = async (req, res) => {
  try {
    console.log("Saving user details...");

    const { fullName, email, phone, city } = req.body;

    // validation
    if (!fullName || !phone || !city) {
      return res.status(400).json({
        success: false,
        error: "Full name, phone and city are required",
      });
    }

    // create user
    const user = new User({ fullName, email, phone, city });
    await user.save();

    return res.status(201).json({ success: true, user });
  } catch (err) {
    console.error("Save user error:", err);

    // handle duplicate phone error
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        error: "Phone number already exists",
      });
    }

    return res.status(500).json({
      success: false,
      error: err.message || "Failed to save user details",
    });
  }
};

// ✅ Fetch ALL users
export const fetchAllUsers = async (req, res) => {
  try {
    const users = await User.find(); // fetch all
    return res.status(200).json({ success: true, users });
  } catch (err) {
    console.error("Error fetching users:", err);
    return res.status(500).json({
      success: false,
      error: err.message || "Error fetching users",
    });
  }
};

// ✅ Fetch single user by ID
export const fetchUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    return res.status(200).json({ success: true, user });
  } catch (err) {
    console.error("Error fetching user:", err);
    return res.status(500).json({
      success: false,
      error: err.message || "Error fetching user",
    });
  }
};
  