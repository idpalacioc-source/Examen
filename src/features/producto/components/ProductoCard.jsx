import { useNavigate } from "react-router-dom";

const ProductoCard = ({ producto }) => {
  const navigate = useNavigate();
  const imagen = producto.images?.[0] || "https://via.placeholder.com/600x400";

  return (
    <div className="producto-card" onClick={() => navigate(`/producto/${producto.id}`)}>
      <div className="producto-imagen">
        <img src={imagen} alt={producto.title} />
      </div>
      <div className="producto-info">
        <h3 className="producto-titulo">{producto.title}</h3>
        <p className="producto-descripcion">{producto.description}</p>
        <p className="producto-precio">${producto.price}</p>
      </div>
    </div>
  );
};

export default ProductoCard;
