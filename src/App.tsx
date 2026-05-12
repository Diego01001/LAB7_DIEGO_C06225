import { useEffect, useState } from 'react';
import './App.css';

type Producto = {
    id: number;
    nombre: string;
    categoria: string;
    precio: number;
    stock: number;
};

function App() {
    const [productos, setProductos] = useState<Producto[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = async () => {
        try {
            setCargando(true);
            setError('');

            const respuesta = await fetch('https://localhost:7064/api/products');

            if (!respuesta.ok) {
                throw new Error('No se pudieron cargar los productos.');
            }

            const datos: Producto[] = await respuesta.json();

            setProductos(datos);
        } catch (error) {
            setError('Ocurrió un error al consumir la API.');
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className="contenedor">
            <section className="tarjeta">
                <div className="encabezado">
                    <div>
                        <h1></h1>
                        <p>Listado de productos obtenido desde la API de Inventario.</p>
                    </div>

                    <button onClick={cargarProductos}>Actualizar</button>
                </div>

                {cargando && <p className="mensaje">Cargando productos...</p>}

                {error && <p className="error">{error}</p>}

                {!cargando && !error && (
                    <table className="tabla-productos">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Nombre</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Stock</th>
                            </tr>
                        </thead>

                        <tbody>
                            {productos.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="mensaje">
                                        No hay productos registrados.
                                    </td>
                                </tr>
                            ) : (
                                productos.map((producto) => (
                                    <tr key={producto.id}>
                                        <td>{producto.id}</td>
                                        <td>{producto.nombre}</td>
                                        <td>{producto.categoria}</td>
                                        <td>₡{producto.precio.toLocaleString()}</td>
                                        <td>{producto.stock}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}
            </section>
        </main>
    );
}

export default App;