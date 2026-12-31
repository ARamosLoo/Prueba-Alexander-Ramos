from fastapi import HTTPException

import repository


def listar_productos():
    return repository.listar_productos()


def registrar_venta(producto_id, cantidad):
    if cantidad <= 0:
        raise HTTPException(400, "La cantidad debe ser mayor a 0")

    producto = repository.buscar_producto(producto_id)
    if not producto:
        raise HTTPException(400, "El producto no existe")
    if producto["stock"] < cantidad:
        raise HTTPException(409, "Stock insuficiente")

    producto["stock"] -= cantidad
    return repository.guardar_venta(producto_id, cantidad)
