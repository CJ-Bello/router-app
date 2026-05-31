import { useParams, useNavigate } from "react-router-dom";

export default function UserPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  return (
    <div>
      <h1>User ID: {id}</h1>

      <button onClick={() => navigate(-1)}>
        Back to Users
      </button>
    </div>
  );
}