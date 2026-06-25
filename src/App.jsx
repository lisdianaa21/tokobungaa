import { useState } from "react";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      nama: "Monstera",
      harga: 150000,
      gambar:
        "https://images.unsplash.com/photo-1545241047-6083a3684587?w=500",
    },
    {
      id: 2,
      nama: "Kaktus Mini",
      harga: 30000,
      gambar:
        "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500",
    },
    {
      id: 3,
      nama: "Sirih Gading",
      harga: 50000,
      gambar:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
    },
  ];

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const addToCart = (produk) => {
    setCart([...cart, produk]);

    alert(produk.nama + " berhasil ditambahkan 🌱");
  };

  const filteredProducts = products.filter((item) =>
    item.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🌱 Rumah Hijau</h1>

      <h2>Keranjang: {cart.length} item</h2>

      <input
        type="text"
        placeholder="Cari tanaman..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <div className="product-grid">
        {filteredProducts.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.gambar} alt={item.nama} />

            <h3>{item.nama}</h3>

            <p>
              Rp {item.harga.toLocaleString("id-ID")}
            </p>

            <button onClick={() => addToCart(item)}>
              Tambah ke Keranjang
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;