const bcrypt = require("bcrypt");
const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
const cloudinary = require("../config/cloudinary");

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};



const loginUser = async (req, res) => {
const { email, password } = req.body;

if (!email || !password) {
    return res.status(400).json({
        success: false,
        message: "Email and Password are required"
    });
}
const user = await User.findOne({ email });

if (!user) {
    return res.status(400).json({
        success: false,
        message: "Invalid email or password"
    });
}

const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) {
    return res.status(400).json({
        success: false,
        message: "Invalid email or password"
    });
}
const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
);

res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000
});

return res.status(200).json({
    success: true,
    message: "Login successful",
    
});

}


const getProfile = async (req, res) => {

    const user = await User.findById(req.user.id).select("-password");

    return res.status(200).json({
        success: true,
        user
    });

}


const uploadProfilePhoto = async (req, res) => {

  console.log(req.file);
console.log(req.user);
if (!req.file) {
    return res.status(400).json({
        success: false,
        message: "Please upload a file"
    });
}
const result = await cloudinary.uploader.upload(req.file.path, {
    folder: "profile_photos",
});
console.log(req.user);
console.log(req.user.id);

const updatedUser = await User.findByIdAndUpdate(
  req.user.id,
  {
    profilePhoto: result.secure_url,
    profileImagePublicId: result.public_id,
  },
  { new: true }
);

console.log(updatedUser);
return res.status(200).json({
    success: true,
    message: "Image uploaded successfully",
    imageUrl: result.secure_url
});

// return res.status(200).json({
//     success: true,
//     message: "Image uploaded successfully",
//     imageUrl: result.secure_url,
// });

// return res.status(200).json({
//     success: true,
//     message: "File uploaded successfully",
//     file: req.file
// });
};


const updateProfile = async (req, res) => {
    try {

        const { name, bio } = req.body;

        // Validation
        if (!name && !bio) {
            return res.status(400).json({
                success: false,
                message: "Please provide name or email"
            });
        }

        // Logged in user
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Update fields
        if (name) {
            user.name = name;
        }

        if (bio) {
            user.bio = bio;
        }

        // Save changes
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




const logoutUser = async (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({
    success: true,
    message: "Logout successful"
});
}

module.exports = {
  registerUser,
   loginUser,
     getProfile,
      logoutUser,
      uploadProfilePhoto,
      updateProfile
};