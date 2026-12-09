"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

const API = "http://localhost:8000/matkul";

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [gagal, setGagal] = useState("");

  useEffect(() => {
    fetch(API)
      .then((r) => {
        if (!r.ok) throw new Error("Gagal memuat data (" + r.status + ")");
        return r.json();
      })
      .then((data) => setMatkul(data))
      .catch((e) => setGagal(e.message))
      .finally(() => setMemuat(false));
  }, []);

  const totalSks = matkul.reduce((t, m) => t + m.sks, 0);

  if (memuat) {
    return (
      <main>
        <h1>Mata kuliah</h1>
        <p>Memuat...</p>
      </main>
    );
  }

  if (gagal) {
    return (
      <main>
        <h1>Mata kuliah</h1>
        <p role="alert">{gagal}</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Mata kuliah</h1>
      <p>Total {totalSks} SKS</p>
      {matkul.map((m) => (
        <KartuMatkul key={m.kode} kode={m.kode} nama={m.nama} sks={m.sks} />
      ))}
    </main>
  );
}
