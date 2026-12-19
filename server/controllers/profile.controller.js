
import User from "../models/userModel.js";
import Profile from "../models/profile.model.js";

export const createProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.params.id;
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const {
      firstName,
      lastName,
      username,
      email,
      phone,
      gender,
      dateOfBirth,
      profileFor,
      bio,
      height,
      weight,
      maritalStatus,
      country,
      state,
      city,
      nationality,
      religion,
      community,
      caste,
      motherTongue,
      educationLevel,
      profession,
      annualIncome,
      hobbies,
      interests,
      familyDetails,
      partnerPreference,
    } = req.body || {};

    const profile = await Profile.findOneAndUpdate(
      { user: userId },
      {
        $set: {
          user: userId,
          firstName,
          lastName,
          username,
          email: email || user.email,
          phone,
          gender,
          dateOfBirth,
          profileFor,
          bio,
          height,
          weight,
          maritalStatus,
          country,
          state,
          city,
          nationality,
          religion,
          community,
          caste,
          motherTongue,
          educationLevel,
          profession,
          annualIncome,
          hobbies,
          interests,
          familyDetails,
          partnerPreference,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile created successfully",
      profile,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const getProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.params.id;
    let profile = await Profile.findOne({ $or: [{ user: userId }, { _id: userId }] });
    if (!profile) {
      profile = await User.findById(userId);
    }
    if (!profile) {
      return res.status(404).json({ message: "Profile not found", success: false });
    }
    res.status(200).json({ message: "Profile fetched successfully", profile, success: true });

  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message, success: false });
  }
}

export const getAllProfiles = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const skip = (page - 1) * limit;

    const total = await Profile.countDocuments();

    const profiles = await Profile.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Profiles fetched successfully",
      success: true,
      profiles,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
      success: false
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.params.id;
    const updates = { ...(req.body || {}) };
    delete updates._id;
    delete updates.user;
    delete updates.password;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided to update",
      });
    }

    const profile = await Profile.findOneAndUpdate(
      { $or: [{ user: userId }, { _id: userId }] },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteProfile = async (req, res) => {
  try {
    const id = req.user?.id || req.params.id;
    let profile = await Profile.findOneAndDelete({ $or: [{ user: id }, { _id: id }] });
    if (!profile) {
      profile = await User.findByIdAndDelete(id);
    }
    if (!profile) return res.status(404).json({ message: "Profile not found", success: false })
    res.status(200).json({ message: "Profile deleted successfully", profile, success: true });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message, success: false });
  }
}