import React, { useMemo } from "react";

export default function UserList() {
  const users = [
    { id: 1, name: "An", age: 16 },
    { id: 2, name: "Bình", age: 20 },
    { id: 3, name: "Chi", age: 25 },
    { id: 4, name: "Dung", age: 17 },
    { id: 5, name: "Huy", age: 22 },
  ];

  const filteredUsers = useMemo(() => {
    return users.filter((user) => user.age > 18);
  }, [users]);

  return (
    <div>
      <h2>Danh sách người dùng trên 18 tuổi:</h2>
      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age} tuổi
          </li>
        ))}
      </ul>
    </div>
  );
}
