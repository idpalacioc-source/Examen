import { useEffect, useState } from "react";
import { getProductos } from "../service/productoService";
import ProductoCard from "../components/ProductoCard";
import Loader from "../../../shared/components/Loader";

const ProductosPage = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtener = async () => {
      const data = await getProductos();
      setProductos(data);
      setCargando(false);
    };
    obtener();
  }, []);

  if (cargando) return <Loader />;

  return (
    <div>
      <h1>Productos</h1>
      <div className="grid">
        {productos.map((p) => (
          <ProductoCard key={p.id} producto={p} />
        ))}
      </div>
    </div>
  );
};

export default ProductosPage;
