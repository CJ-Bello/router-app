import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Chiaki" },
  { id: 2, name: "Nagito" },
  { id: 3, name: "Shuichi" }
];

export default function Users() {
  return (
    <div>
      <h1>Users List</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}