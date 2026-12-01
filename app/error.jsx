'use client';
export default function ErrorPage({reset}){return <main className="error-page"><h1>Halaman belum dapat dimuat</h1><p>Periksa koneksi atau konfigurasi layanan. Data Anda tidak dihapus.</p><button className="button primary" onClick={()=>reset()}>Coba lagi</button> <a className="button outline" href="/">Beranda</a></main>;}
