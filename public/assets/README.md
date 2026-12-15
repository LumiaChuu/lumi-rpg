# Game Assets

Folder ini menyimpan asset runtime yang dimuat langsung oleh Phaser melalui URL dari folder `public/`.

## Struktur

```text
assets/
├── characters/
│   ├── lumi/
│   └── piko/
└── effects/
```

## Panduan penamaan

- Gunakan nama file huruf kecil dan tanda hubung, misalnya `lumi-idle.png`.
- Simpan sprite sheet karakter di folder karakter masing-masing.
- Simpan visual effect, projectile, impact, dan particles di folder `effects/`.
- Pertahankan transparansi PNG jika asset membutuhkannya.
- Catat ukuran frame dan jumlah frame sebelum mengintegrasikan sprite sheet ke Phaser.

Asset belum otomatis dimuat oleh game hanya karena berada di folder ini. Loader dan konfigurasi animasi akan diintegrasikan setelah asset tersedia dan spesifikasinya diperiksa.
