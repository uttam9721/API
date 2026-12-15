
import User from "../models/userModel.js";
import Profile from "../models/profile.model.js";

export const createProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.params.id;

    const {
      firstName,
      lastName,
      username,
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
    } = req.body;

    const profile = await Profile.findOneAndUpdate(
      { user: userId },
      {
        $set: {
          user: userId,
          firstName,
          lastName,
          username,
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
    res.json({ message: "Internal server error", error: error.message, success: false });
  }
}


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
    res.json({ message: "Internal server error", error: error.message, success: false });
  }
}