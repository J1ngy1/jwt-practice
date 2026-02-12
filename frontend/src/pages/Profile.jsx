import { useState, useContext } from "react";
import { getProfile, refreshToken } from "../api/auth";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);

  const loadProfile = async () => {
    let token = localStorage.getItem("accessToken");

    let res = await getProfile(token);

    if (res.status === 401) {
      const refresh = localStorage.getItem("refreshToken");
      const newToken = await refreshToken(refresh);

      if (newToken.accessToken) {
        localStorage.setItem("accessToken", newToken.accessToken);
        res = await getProfile(newToken.accessToken);
      }
    }

    const data = await res.json();
    setProfile(data);
  };

  return (
    <div>
      <h2>Profile</h2>
      <button onClick={loadProfile}>Load Profile</button>
      <button onClick={logout}>Logout</button>

      {profile && <pre>{JSON.stringify(profile, null, 2)}</pre>}
    </div>
  );
}
