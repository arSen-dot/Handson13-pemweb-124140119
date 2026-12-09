"use client";

// Halaman Ringkas pengumuman (TODO 3, P13):
// textarea masukan, tombol Ringkas yang mati saat memuat, teks status
// dengan perkiraan waktu, tombol Batal dengan AbortController, hasil
// berlabel "Dibuat AI" yang bisa diedit, dan pesan galat untuk 502.
import { useRef, useState } from "react";

const API = "http://localhost:8000/ringkas";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState("");
  const [hasil, setHasil] = useState("");
  const [kategori, setKategori] = useState("");
  const pengendali = useRef(null);

  async function ringkas() {
    setMemuat(true);
    setGalat("");
    setHasil("");
    setKategori("");
    pengendali.current = new AbortController();
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: pengendali.current.signal,
      });
      if (res.status === 422) {
        setGalat("Teks terlalu pendek atau terlalu panjang (50-4900 karakter).");
        return;
      }
      if (res.status === 502) {
        setGalat("Layanan AI sedang tidak dapat dihubungi. Coba lagi nanti.");
        return;
      }
      if (!res.ok) {
        setGalat("Gagal meringkas (status " + res.status + ").");
        return;
      }
      const data = await res.json();
      setHasil(data.poin.join("\n"));
      setKategori(data.kategori);
    } catch (e) {
      if (e.name === "AbortError") {
        setGalat("Peringkasan dibatalkan.");
      } else {
        setGalat("Tidak dapat menghubungi server. Pastikan API FastAPI jalan.");
      }
    } finally {
      setMemuat(false);
    }
  }

  function batal() {
    pengendali.current?.abort();
  }

  return (
    <main>
      <h1>Ringkas pengumuman</h1>
      <p>
        <label>
          Teks pengumuman
          <br />
          <textarea
            rows={8}
            cols={60}
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
            placeholder="Tempel teks pengumuman di sini (50-4900 karakter)"
          />
        </label>
      </p>
      <p>
        <button type="button" onClick={ringkas} disabled={memuat || teks.length === 0}>
          Ringkas
        </button>{" "}
        {memuat && (
          <button type="button" onClick={batal}>
            Batal
          </button>
        )}
      </p>
      {memuat && <p>Memuat... perkiraan 5-10 detik.</p>}
      {galat && <p role="alert">{galat}</p>}
      {hasil && (
        <section>
          <p>
            <strong>Dibuat AI</strong> — kategori: {kategori}
          </p>
          <textarea
            rows={6}
            cols={60}
            value={hasil}
            onChange={(e) => setHasil(e.target.value)}
          />
        </section>
      )}
    </main>
  );
}
