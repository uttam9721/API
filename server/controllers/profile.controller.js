
import User from "../models/user.model.js";

export const createProfile = async (req, res) => {
  try {
    const userId = req.user.id;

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

    const profile = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          firstName,
          lastName,
          username,
          phone,
          gender,
          dateOfBirth,
          profileFor,
          bio,
        //   bio,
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
