
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // 1. Basic Information
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      trim: true,
    },

    username: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },

    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    password: {
      type: String,
      select: false,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
    },

    dateOfBirth: {
      type: Date,
      required: true,
    },

    profileFor: {
      type: String,
      enum: [
        "Myself",
        "Son",
        "Daughter",
        "Brother",
        "Sister",
        "Friend",
        "Relative",
      ],
      default: "Myself",
    },

    // 2. Profile Details
    bio: {
      type: String,
      maxlength: 1000,
    },

    profileImage: {
      type: String,
    },

    profileImages: [
      {
        url: String,
        publicId: String,
        isPrimary: {
          type: Boolean,
          default: false,
        },
      },
    ],

    height: {
      type: String,
    },

    weight: {
      type: String,
    },

    maritalStatus: {
      type: String,
      enum: [
        "Never Married",
        "Divorced",
        "Widowed",
        "Awaiting Divorce",
      ],
    },

    hasChildren: {
      type: String,
      enum: ["Yes", "No", "Not Applicable"],
    },

    // 3. Location
    country: String,
    state: String,
    city: String,
    address: String,
    zipCode: String,

    nationality: String,
    grewUpIn: String,

    // 4. Religion & Community
    religion: String,
    community: String,
    caste: String,
    subCaste: String,
    motherTongue: String,

    religionHabits: {
      diet: {
        type: String,
        enum: ["Vegetarian", "Non-Vegetarian", "Eggetarian", "Vegan", "Other"],
      },
      smoking: {
        type: String,
        enum: ["No", "Occasionally", "Yes"],
      },
      drinking: {
        type: String,
        enum: ["No", "Occasionally", "Yes"],
      },
      religiousValues: String,
    },

    // 5. Education
    educationLevel: String,
    highestQualification: String,
    college: String,
    university: String,

    // 6. Profession
    employmentType: {
      type: String,
      enum: [
        "Private Job",
        "Government Job",
        "Business",
        "Self Employed",
        "Not Working",
        "Other",
      ],
    },

    profession: String,
    company: String,
    annualIncome: String,
    workLocation: String,

    // 7. Personal Details
    hobbies: [String],
    interests: [String],
    personality: [String],
    languages: [String],

    // 8. Family Details
    familyDetails: {
      familyType: {
        type: String,
        enum: ["Joint Family", "Nuclear Family"],
      },
      familyStatus: String,
      fatherOccupation: String,
      motherOccupation: String,
      brothers: Number,
      marriedBrothers: Number,
      sisters: Number,
      marriedSisters: Number,
      aboutFamily: String,
    },

    // 9. Partner Preferences
    partnerPreference: {
      ageRange: {
        min: Number,
        max: Number,
      },

      heightRange: {
        min: String,
        max: String,
      },

      maritalStatus: [String],
      religion: [String],
      community: [String],
      caste: [String],
      motherTongue: [String],
      country: [String],
      state: [String],
      education: [String],
      profession: [String],
      incomeRange: {
        min: Number,
        max: Number,
      },
      diet: [String],
      smoking: [String],
      drinking: [String],
    },

    // 10. Dating Preferences
    relationshipGoal: {
      type: String,
      enum: [
        "Marriage",
        "Long Term Relationship",
        "Short Term Dating",
        "Friendship",
        "Not Sure",
      ],
    },

    interestedIn: {
      type: [String],
      enum: ["Male", "Female", "Other"],
    },

    // 11. Verification
    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    isPhoneVerified: {
      type: Boolean,
      default: false,
    },

    isProfileVerified: {
      type: Boolean,
      default: false,
    },

    verificationStatus: {
      type: String,
      enum: ["Pending", "Verified", "Rejected"],
      default: "Pending",
    },

    // 12. Privacy
    privacySettings: {
      showPhone: {
        type: Boolean,
        default: false,
      },
      showEmail: {
        type: Boolean,
        default: false,
      },
      showIncome: {
        type: Boolean,
        default: false,
      },
      profileVisibility: {
        type: String,
        enum: ["Public", "Private", "Matches Only"],
        default: "Public",
      },
    },

    // 13. Account Settings
    role: {
      type: String,
      enum: ["user", "admin", "moderator"],
      default: "user",
    },

    accountStatus: {
      type: String,
      enum: ["Active", "Inactive", "Blocked", "Deleted"],
      default: "Active",
    },

    isOnline: {
      type: Boolean,
      default: false,
    },

    lastSeen: Date,

    // 14. Subscription
    subscription: {
      plan: {
        type: String,
        enum: ["Free", "Silver", "Gold", "Premium"],
        default: "Free",
      },
      startDate: Date,
      endDate: Date,
      isActive: {
        type: Boolean,
        default: false,
      },
    },

    // 15. Profile Completion
    profileCompletion: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // 16. Activity
    lastActiveAt: Date,

  },
  {
    timestamps: true,
  }
);

const Profile = mongoose.model("Profile", userSchema);

export default Profile;
