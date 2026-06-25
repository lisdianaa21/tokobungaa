function Navbar() {
  return (
    <nav id="navbar">
      <div className="logo">
        🌱 Rumah Hijau
      </div>

      <ul className="nav-links">
        <li><a href="#beranda">Beranda</a></li>
        <li><a href="#produk">Produk</a></li>
        <li><a href="#keranjang">Keranjang</a></li>
        <li><a href="#tentang">Tentang</a></li>
        <li><a href="#kontak">Kontak</a></li>
      </ul>
    </nav>
  )
}

export default Navbar