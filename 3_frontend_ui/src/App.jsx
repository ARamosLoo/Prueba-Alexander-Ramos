import { useEffect, useState } from 'react';

const API = 'http://localhost:8000/api';

export default function App() {
  const [productos, setProductos] = useState([]);
  const [productoId, setProductoId] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState('');

  const cargarProductos = async () => {
    const res = await fetch(`${API}/productos`);
    setProductos(await res.json());
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const registrarVenta = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/ventas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productoId: Number(productoId), cantidad: Number(cantidad) }),
    });
    const data = await res.json();
    setMensaje(res.ok ? 'Venta registrada' : data.detail);
    cargarProductos();
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Ventas e Inventario</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {productos.map((p) => (
          <div key={p.id} className="border rounded-lg p-4 shadow-sm">
            <h2 className="font-semibold">{p.nombre}</h2>
            <p>S/ {p.precio}</p>
            <p>Stock: {p.stock}</p>
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                p.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}
            >
              {p.stock > 0 ? 'Disponible' : 'Agotado'}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={registrarVenta} className="flex flex-wrap gap-2">
        <select
          value={productoId}
          onChange={(e) => setProductoId(e.target.value)}
          className="border rounded px-2 py-1"
          required
        >
          <option value="">Seleccione producto</option>
          {productos.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          className="border rounded px-2 py-1 w-24"
          required
        />
        <button className="bg-blue-600 text-white rounded px-4 py-1">Registrar venta</button>
      </form>

      {mensaje && <p className="mt-3 text-sm">{mensaje}</p>}
    </main>
  );
}
