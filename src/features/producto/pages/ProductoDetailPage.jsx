import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductoPorId } from "../service/productoService";
import ImageGallery from "../components/ImageGallery";
import Loader from "../../../shared/components/Loader";

const ProductoDetailPage = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtener = async () => {
      const data = await getProductoPorId(id);
      setProducto(data);
      setCargando(false);
    };
    obtener();
  }, [id]);

  if (cargando) return <Loader />;
  if (!producto) return <p>Producto no encontrado</p>;

  return (
    <div className="detalle">
      <Link to="/productos" className="volver">&larr; Volver a productos</Link>

      <div className="detalle-contenido">
        <ImageGallery images={producto.images} />

        <div className="detalle-info">
          <span className="etiqueta-nuevo">Nuevo</span>
          <h1>{producto.title}</h1>
          {producto.category?.name && (
            <span className="etiqueta-marca">{producto.category.name}</span>
          )}
          <p className="precio-detalle">${producto.price}</p>
          <p className="envio-gratis">Envío gratis</p>

          <hr />

          <h2>Acerca de este producto</h2>
          <p className="descripcion">{producto.description}</p>

          <button className="btn-comprar">COMPRAR AHORA</button>
          <button className="btn-carrito">AGREGAR AL CARRITO</button>
        </div>
      </div>

      <div className="descripcion-extra">
        <h2>Descripción</h2>
        <p>{producto.description}</p>
      </div>
    </div>
  );
};

export default ProductoDetailPage;
