"use client";

import { useEffect, useState } from "react";
import { api } from "../services/api";

type Product = {
  id: number;
  name: string;
  price: number;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  async function loadProducts() {
    const res = await api.get("/products");
    setProducts(res.data);
  }

  async function createProduct() {
    await api.post("/products", { name, price });
    setName("");
    setPrice("");
    loadProducts();
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>CRUD Produtos</h1>

      <input
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Preço"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={createProduct}>Criar</button>

      <hr />

      {products.length === 0 && <p>Nenhum produto ainda 😅</p>}

      {products.map((p) => (
        <div key={p.id}>
          {p.name} - R$ {p.price}

          <button
            onClick={async () => {
              await api.delete(`/products/${p.id}`);
              loadProducts();
            }}
            style={{ marginLeft: 10 }}
          >
            ❌
          </button>
        </div>
      ))}
    </div>
  );
}