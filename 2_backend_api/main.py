from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import service

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])


class Venta(BaseModel):
    productoId: int
    cantidad: int


@app.get("/api/productos")
async def listar_productos():
    return service.listar_productos()


# async sin await: la validacion y el descuento no se intercalan con otra venta
@app.post("/api/ventas", status_code=201)
async def registrar_venta(venta: Venta):
    return service.registrar_venta(venta.productoId, venta.cantidad)
