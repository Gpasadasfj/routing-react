import { useNavigate } from "react-router-dom";
import { useAtom } from "jotai";
import { loginAtom } from "../atoms/auth";

export default function Login() {
  const [login, setLogin] = useAtom(loginAtom);
  const navigate = useNavigate();

  const handleLogin = () => {
    setLogin(!login);
  };

  const adminMode = () => {
    if (login) navigate("/admin");
  };

  return (
    <div>
      <button onClick={handleLogin}>Login/Logout</button>
      {login ? <p>Usuario Logeado</p> : <p>Usuario no Logeado</p>}
      <button onClick={() => adminMode()}>Ingresar</button>
    </div>
  );
}
