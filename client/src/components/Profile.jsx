import React, { useState, useEffect } from "react";
import { getProfile } from "../api/Profile";

const getUserId = () => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if (payload?.id) return payload.id;
    } catch {
      // ignore invalid token
    }
  }
  const storedId = localStorage.getItem("userId");
  if (storedId && storedId !== "69ecfd45db239836166734d1") {
    return storedId;
  }
  return null;
};

const InfoRow = ({ label, value }) => {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 border-b border-rose-50 last:border-b-0 text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-900 font-medium text-right">{value}</span>
    </div>
  );
};

const TagList = ({ label, items }) => {
  if (!Array.isArray(items) || items.length === 0) return null;
  return (
    <div>
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <span
            key={idx}
            className="px-3 py-1 rounded-full text-xs font-medium bg-rose-50 border border-rose-200 text-rose-700"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

const SectionCard = ({ title, children }) => (
  <div className="bg-white border border-rose-100 rounded-2xl p-6 shadow-sm">
    <h3 className="text-xs font-bold uppercase tracking-[2px] text-rose-700 mb-4">
      {title}
    </h3>
    <div className="space-y-1">{children}</div>
  </div>
);

const Profile = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = getUserId();

  useEffect(() => {
    const getProfileData = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      const res = await getProfile(userId);
      setProfileData(res);
      setLoading(false);
    };
    getProfileData();
  }, [userId]);

  const profile = profileData?.profile;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-gray-500 text-sm">Loading profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="bg-white border border-rose-100 rounded-2xl p-8 text-center max-w-md mx-auto mt-10 shadow-sm">
        <p className="text-rose-700 font-medium">Profile not found.</p>
        <p className="text-xs text-gray-500 mt-2">
          Please log in or create your profile first.
        </p>
      </div>
    );
  }

  const fullName = profile.firstName
    ? `${profile.firstName} ${profile.lastName || ""}`.trim()
    : profile.name || "User";

  const formattedDob = profile.dateOfBirth
    ? new Date(profile.dateOfBirth).toLocaleDateString()
    : null;

  const locationText = [profile.city, profile.state, profile.country]
    .filter(Boolean)
    .join(", ");

  const hasLifestyleTags =
    profile.hobbies?.length > 0 ||
    profile.interests?.length > 0 ||
    profile.personality?.length > 0 ||
    profile.languages?.length > 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      {/* Header Card */}
      <div className="bg-gradient-to-r from-rose-50 via-white to-amber-50/50 border border-rose-100 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center shadow-sm">
        {profile.profileImage ? (
          <img
            src={profile.profileImage}
            alt={fullName}
            className="w-24 h-24 rounded-full object-cover border-2 border-rose-600 shadow-md shadow-rose-600/20 shrink-0"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-rose-100 border-2 border-rose-600 flex items-center justify-center text-3xl font-bold text-rose-700 shrink-0">
            {fullName.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{fullName}</h1>
            {profile.username && (
              <span className="text-sm text-gray-500">@{profile.username}</span>
            )}
            {profile.verificationStatus && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 border border-rose-200 text-rose-700">
                {profile.verificationStatus}
              </span>
            )}
            {profile.subscription?.plan && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 border border-amber-200 text-amber-800">
                {profile.subscription.plan} Plan
              </span>
            )}
          </div>

          {profile.profession && (
            <p className="text-sm text-gray-700 font-medium">
              {profile.profession}
              {profile.company ? ` at ${profile.company}` : ""}
            </p>
          )}
          {locationText && <p className="text-xs text-gray-500">{locationText}</p>}
          {profile.bio && (
            <p className="text-sm text-gray-600 pt-1 leading-relaxed">
              {profile.bio}
            </p>
          )}
        </div>
      </div>

      {/* Photos */}
      {Array.isArray(profile.profileImages) && profile.profileImages.length > 0 && (
        <SectionCard title="Photos">
          <div className="flex flex-wrap gap-3">
            {profile.profileImages.map((img, idx) => (
              <img
                key={img.publicId || idx}
                src={img.url}
                alt={`${fullName} ${idx + 1}`}
                className="w-28 h-28 rounded-xl object-cover border border-rose-100"
              />
            ))}
          </div>
        </SectionCard>
      )}

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SectionCard title="Basic Information">
          <InfoRow label="Email" value={profile.email} />
          <InfoRow label="Phone" value={profile.phone} />
          <InfoRow label="Gender" value={profile.gender} />
          <InfoRow label="Date of Birth" value={formattedDob} />
          <InfoRow label="Marital Status" value={profile.maritalStatus} />
          <InfoRow label="Height" value={profile.height} />
          <InfoRow label="Weight" value={profile.weight} />
          <InfoRow label="Profile For" value={profile.profileFor} />
          <InfoRow label="Relationship Goal" value={profile.relationshipGoal} />
        </SectionCard>

        {(profile.religion ||
          profile.motherTongue ||
          profile.nationality ||
          profile.religionHabits) && (
          <SectionCard title="Religion & Lifestyle">
            <InfoRow label="Religion" value={profile.religion} />
            <InfoRow label="Community" value={profile.community} />
            <InfoRow label="Caste" value={profile.caste} />
            <InfoRow label="Mother Tongue" value={profile.motherTongue} />
            <InfoRow label="Nationality" value={profile.nationality} />
            <InfoRow label="Grew Up In" value={profile.grewUpIn} />
            <InfoRow label="Diet" value={profile.religionHabits?.diet} />
            <InfoRow label="Smoking" value={profile.religionHabits?.smoking} />
            <InfoRow label="Drinking" value={profile.religionHabits?.drinking} />
          </SectionCard>
        )}

        {(profile.educationLevel ||
          profile.profession ||
          profile.company ||
          profile.annualIncome) && (
          <SectionCard title="Education & Career">
            <InfoRow label="Education Level" value={profile.educationLevel} />
            <InfoRow label="Qualification" value={profile.highestQualification} />
            <InfoRow label="College" value={profile.college} />
            <InfoRow label="University" value={profile.university} />
            <InfoRow label="Employment" value={profile.employmentType} />
            <InfoRow label="Profession" value={profile.profession} />
            <InfoRow label="Company" value={profile.company} />
            <InfoRow label="Annual Income" value={profile.annualIncome} />
            <InfoRow label="Work Location" value={profile.workLocation} />
          </SectionCard>
        )}

        {profile.familyDetails && (
          <SectionCard title="Family Details">
            <InfoRow label="Family Type" value={profile.familyDetails.familyType} />
            <InfoRow label="Family Status" value={profile.familyDetails.familyStatus} />
            <InfoRow label="Father Occupation" value={profile.familyDetails.fatherOccupation} />
            <InfoRow label="Mother Occupation" value={profile.familyDetails.motherOccupation} />
            <InfoRow label="Brothers" value={profile.familyDetails.brothers} />
            <InfoRow label="Sisters" value={profile.familyDetails.sisters} />
            {profile.familyDetails.aboutFamily && (
              <p className="text-sm text-gray-300 pt-2">
                {profile.familyDetails.aboutFamily}
              </p>
            )}
          </SectionCard>
        )}
      </div>

      {/* Hobbies, Interests & Languages */}
      {hasLifestyleTags && (
        <SectionCard title="Interests & Lifestyle">
          <div className="space-y-4">
            <TagList label="Hobbies" items={profile.hobbies} />
            <TagList label="Interests" items={profile.interests} />
            <TagList label="Personality" items={profile.personality} />
            <TagList label="Languages" items={profile.languages} />
          </div>
        </SectionCard>
      )}

      {/* Partner Preferences */}
      {profile.partnerPreference && (
        <SectionCard title="Partner Preferences">
          <InfoRow
            label="Age Range"
            value={
              profile.partnerPreference.ageRange?.min &&
              `${profile.partnerPreference.ageRange.min} - ${profile.partnerPreference.ageRange.max} yrs`
            }
          />
          <InfoRow
            label="Height Range"
            value={
              profile.partnerPreference.heightRange?.min &&
              `${profile.partnerPreference.heightRange.min} - ${profile.partnerPreference.heightRange.max}`
            }
          />
          <div className="space-y-3 pt-2">
            <TagList label="Marital Status" items={profile.partnerPreference.maritalStatus} />
            <TagList label="Religion" items={profile.partnerPreference.religion} />
            <TagList label="Mother Tongue" items={profile.partnerPreference.motherTongue} />
            <TagList label="Country" items={profile.partnerPreference.country} />
            <TagList label="Education" items={profile.partnerPreference.education} />
            <TagList label="Profession" items={profile.partnerPreference.profession} />
            <TagList label="Diet" items={profile.partnerPreference.diet} />
          </div>
        </SectionCard>
      )}
    </div>
  );
};

export default Profile;
