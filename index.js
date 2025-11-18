const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password@123',
    database: 'mahasiswa'
});

db.connect(err => {
    if (err) throw err;
    console.log('Koneksi ke database berhasil');
});

app.get('/mahasiswa', (req, res) => {
    db.query('SELECT * FROM mahasiswa', (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});


app.post('/mahasiswa', (req, res) => {
    const { nama, nim, jurusan, semester } = req.body;
    db.query(
        'INSERT INTO mahasiswa (nama, nim, jurusan, semester) VALUES (?, ?, ?, ?)',
        [nama, nim, jurusan, semester],
        (err, result) => {
            if (err) throw err;
            res.json({ message: 'Data berhasil ditambahkan', id: result.insertId });
        }
    );
});


app.get('/mahasiswa/:id', (req, res) => {
    db.query('SELECT * FROM mahasiswa WHERE id = ?', [req.params.id], (err, result) => {
        if (err) throw err;
        if (result.length === 0) return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
        res.json(result[0]);
    });
});


app.put('/mahasiswa/:id', (req, res) => {
    const { nama, nim, jurusan, semester } = req.body;
    db.query(
        'UPDATE mahasiswa SET nama=?, nim=?, jurusan=?, semester=? WHERE id=?',
        [nama, nim, jurusan, semester, req.params.id],
        (err, result) => {
            if (err) throw err;
            if (result.affectedRows === 0) return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
            res.json({ message: 'Data berhasil diperbarui' });
        }
    );
});


app.delete('/mahasiswa/:id', (req, res) => {
    db.query('DELETE FROM mahasiswa WHERE id = ?', [req.params.id], (err, result) => {
        if (err) throw err;
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
        res.json({ message: 'Data berhasil dihapus' });
    });
});

app.listen(3000, () => console.log('Server berjalan di port 3000'));
