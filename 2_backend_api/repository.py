productos = [
    {"id": 1, "nombre": "Laptop Pro 14", "precio": 3500, "stock": 10},
    {"id": 2, "nombre": "Monitor 27 UHD", "precio": 1200, "stock": 15},
    {"id": 3, "nombre": "Teclado Mecanico", "precio": 280, "stock": 0},
]
ventas = []


def listar_productos():
    return productos


def buscar_producto(producto_id):
    return next((p for p in productos if p["id"] == producto_id), None)


def guardar_venta(producto_id, cantidad):
    venta = {"id": len(ventas) + 1, "productoId": producto_id, "cantidad": cantidad}
    ventas.append(venta)
    return venta
