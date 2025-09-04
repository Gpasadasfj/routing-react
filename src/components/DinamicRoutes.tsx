import { useParams } from "react-router-dom";

type UserParams = {
  id: string;
};

const users = [
  { id: "1", name: "Ana", age: 25 },
  { id: "2", name: "Luis", age: 30 },
  { id: "3", name: "María", age: 28 },
];

export default function User() {
  const { id } = useParams<UserParams>();

  const user = users.find((u) => u.id === id);

  return (
    <>
      <h2>Nombre: {user?.name}</h2>
      <p>Id de usuario: {user?.id}</p>
      <p>Edad: {user?.age}</p>
    </>
  );
}
