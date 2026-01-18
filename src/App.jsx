import { useState, useCallback } from "react";

const MAHASISWA = Array.from({ length: 10 }, (_, i) => `Mahasiswa ${i + 1}`);
const ASPEK = [
  "aspek_penilaian_1",
  "aspek_penilaian_2",
  "aspek_penilaian_3",
  "aspek_penilaian_4",
];

export default function App() {
  const [nilai, setNilai] = useState(() => {
    const init = {};
    ASPEK.forEach(aspek => {
      init[aspek] = {};
      MAHASISWA.forEach((_, i) => {
        init[aspek][`mahasiswa_${i + 1}`] = 1;
      });
    });
    return init;
  });

  const handleChange = useCallback((aspek, index, value) => {
    setNilai(prev => ({
      ...prev,
      [aspek]: {
        ...prev[aspek],
        [`mahasiswa_${index + 1}`]: Number(value),
      },
    }));
  }, []);

  const handleSimpan = () => {
    console.log(nilai);
    alert("Berhasil! Cek Console (F12)");
  };

  return (
    <div className="container">
      <h1>Aplikasi Penilaian Mahasiswa</h1>

      <table>
        <thead>
          <tr>
            <th></th>
           <th>Aspek<br />Penilaian 1</th>
<th>Aspek<br />Penilaian 2</th>
<th>Aspek<br />Penilaian 3</th>
<th>Aspek<br />Penilaian 4</th>

          </tr>
        </thead>

        <tbody>
          {MAHASISWA.map((nama, i) => (
            <tr key={i}>
              <td className="mahasiswa">
                <span className="avatar">👤</span>
                {nama}
              </td>

              {ASPEK.map(aspek => (
                <td key={aspek}>
                  <select
                    value={nilai[aspek][`mahasiswa_${i + 1}`]}
                    onChange={e =>
                      handleChange(aspek, i, e.target.value)
                    }
                  >
                    {Array.from({ length: 10 }, (_, n) => n + 1).map(v => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="actions">
        <button onClick={handleSimpan}>Simpan</button>
      </div>
    </div>
  );
}
