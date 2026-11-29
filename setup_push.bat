@echo off
echo === Menghapus .git dari gaming-catalog ===
rmdir /s /q "d:\PraktikumWeb\PrakWeb2026_C_243040087\pertemuan3\gaming-catalog\.git"

echo === Init git di root PrakWeb2026_C_243040087 ===
cd /d "d:\PraktikumWeb\PrakWeb2026_C_243040087"
git init
git config user.email "muhammadfarrel2020@gmail.com"
git config user.name "HecatoncheirX"
git remote add origin https://github.com/HecatoncheirX/PrakWeb2026_C_243040087.git

echo === Add semua file ===
git add .
git status

echo === Commit ===
git commit -m "Praktikum Web"

echo === Push ke main ===
git branch -M main
git push -u origin main --force

echo === SELESAI ===
