CREATE TABLE productos (
    id     SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio NUMERIC(10,2) NOT NULL CHECK (precio >= 0),
    stock  INT NOT NULL CHECK (stock >= 0)
);

CREATE TABLE ventas (
    id          SERIAL PRIMARY KEY,
    producto_id INT NOT NULL REFERENCES productos(id),
    cantidad    INT NOT NULL CHECK (cantidad > 0),
    fecha       DATE NOT NULL DEFAULT CURRENT_DATE
);

INSERT INTO productos (nombre, precio, stock) VALUES
('Laptop Pro 14', 3500.00, 10),
('Monitor 27 UHD', 1200.00, 15),
('Teclado Mecanico', 280.00, 0);

INSERT INTO ventas (producto_id, cantidad, fecha) VALUES
(1, 2, CURRENT_DATE - 3),
(2, 4, CURRENT_DATE - 10),
(3, 5, CURRENT_DATE - 15);

-- Top 3 de productos mas vendidos en el ultimo mes
SELECT p.nombre,
       SUM(v.cantidad) AS total_unidades,
       SUM(v.cantidad * p.precio) AS monto_total
FROM ventas v
JOIN productos p ON p.id = v.producto_id
WHERE v.fecha >= CURRENT_DATE - INTERVAL '1 month'
GROUP BY p.id, p.nombre
ORDER BY total_unidades DESC
LIMIT 3;
