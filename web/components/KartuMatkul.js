import styles from "./kartu.module.css";

export default function KartuMatkul({ kode, nama, sks, diambil, onAmbil }) {
  return (
    <article className={styles.kartu}>
      <h2>
        {kode} — {nama}
      </h2>
      <p>{sks} SKS</p>
      <button type="button" onClick={onAmbil} disabled={diambil}>
        {diambil ? "Sudah diambil" : "Ambil mata kuliah"}
      </button>
    </article>
  );
}
