
'use client'
import React from 'react'
import { MdOutlineModeEdit } from "react-icons/md";

function Page() {

  const [profiles, setProfiles] = React.useState([
    { id: 1, name: "Profile 1", editing: false },
    { id: 2, name: "Profile 2", editing: false },
    { id: 3, name: "Profile 3", editing: false },
  ]);

  const handleEditClick = (id) => {
    setProfiles(prev =>
      prev.map(p => p.id === id ? { ...p, editing: true } : p)
    );
  };

  const handleChange = (id, value) => {
    setProfiles(prev =>
      prev.map(p => p.id === id ? { ...p, name: value } : p)
    );
  };

  const handleBlur = (id) => {
    setProfiles(prev =>
      prev.map(p => p.id === id ? { ...p, editing: false } : p)
    );
  };

  return (
    <div className="profile-container">
      {profiles.map(profile => (
        <div className="profile" key={profile.id}>

          {profile.editing ? (
            <input
              autoFocus
              value={profile.name}
              onChange={(e) => handleChange(profile.id, e.target.value)}
              onBlur={() => handleBlur(profile.id)}
              onKeyDown={(e) => e.key === "Enter" && handleBlur(profile.id)}
              className="profile-input"
            />
          ) : (
            <span>{profile.name}</span>
          )}

          <MdOutlineModeEdit
            size={22}
            onClick={() => handleEditClick(profile.id)}
            className="edit-icon"
          />
        </div>
      ))}
    </div>
  );
}

export default Page;

