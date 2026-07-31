import { useEffect, useState } from "react";
import { getCurrentUser } from "../api/authApi";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setProfile(await getCurrentUser());
      } catch (loadError) {
        console.error("Unable to load profile:", loadError);
        setError("Unable to load your profile. Please log in again.");
      }
    };

    loadProfile();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-xl mx-auto bg-slate-800 rounded-xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-cyan-400 mb-6">My Profile</h1>
        {error && <p className="text-red-400">{error}</p>}
        {!profile && !error && <p>Loading profile...</p>}
        {profile && (
          <dl className="space-y-4">
            <div><dt className="text-slate-400">Name</dt><dd>{profile.firstName} {profile.lastName}</dd></div>
            <div><dt className="text-slate-400">Email</dt><dd>{profile.email}</dd></div>
            <div><dt className="text-slate-400">Phone</dt><dd>{profile.phone || "Not provided"}</dd></div>
            <div><dt className="text-slate-400">Role</dt><dd>{profile.role}</dd></div>
          </dl>
        )}
      </div>
    </div>
  );
}

export default Profile;
