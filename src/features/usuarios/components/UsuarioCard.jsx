const UsuarioCard = ({ usuario }) => {
  return (
    <div className="usuario-card">
      <img src={usuario.avatar} alt={usuario.name} />
      <div>
        <h3>{usuario.name}</h3>
        <p>{usuario.email}</p>
        <p className="rol">{usuario.role}</p>
      </div>
    </div>
  );
};

export default UsuarioCard;
