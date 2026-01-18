import React from "react";

import UserCard from "./UserCard";

const UserProfile = ({ user }) => {
  if (!user.show) {
    return <p className="mt-3 text-muted">Profil caché</p>;
  }

  return (
    <UserCard
      name={user.name}
      age={user.age}
      profession={user.profession}
    />
  );
};

export default UserProfile;
