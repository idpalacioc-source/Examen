import { useEffect, useState } from "react";
import { getUsuarios } from "../service/usuarioService";
import UsuarioCard from "../components/UsuarioCard";
import Loader from "../../../shared/components/Loader";

const UsuariosPage = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtener = async () => {
      const data = await getUsuarios();
      setUsuarios(data);
      setCargando(false);
    };
    obtener();
  }, []);

  if (cargando) return <Loader />;

  return (
    <div>
      <h1>Usuarios</h1>
      <div className="grid">
        {usuarios.map((u) => (
          <UsuarioCard key={u.id} usuario={u} />
        ))}
      </div>
    </div>
  );
};

export default UsuariosPage;
