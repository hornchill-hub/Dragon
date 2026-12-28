dragon - Version 0.9.11 (PWA Ready)
===================================
วันที่แพ็ก: 2026-12-28
โปรเจกต์เซตลิสต์คอนเสิร์ต Dragon and The Sun 2027 (ธีม Obsidian & Champagne Gold) + HC Live Beta 39

สิ่งใหม่ใน v0.9.11:
- อัปเดตข้อมูลออฟไลน์เพลง "14 หยุดฝันก็ไปไม่ถึง" เป็น data (ติ๊กถูกสีเขียว) ตรงกับ Google Sheets (32 data / 11 ร้อง+CLICK / 7 ยังไม่เริ่ม)
- แก้บั๊ก precacheAllChords (ตัดโค้ดตกค้าง, แก้ catch block ไม่ให้อ่าน IndexedDB ซ้ำจนเกิด unhandled error, และแก้เงื่อนไขตรวจ modifiedTime ให้สม่ำเสมอ)
- อัปเดต Service Worker cache เป็น dragon-pwa-v0.9.11

วิธีอัปโหลดขึ้น GitHub Pages / Cloudflare:
1. แตกไฟล์ ZIP ทั้งหมด
2. อัปโหลดทับที่ https://github.com/hornchill-hub/Dragon/upload/main
3. กด Commit changes รอ 1-2 นาที
4. เปิด https://dragon.hornchill.workers.dev แล้วรีเฟรชเพื่ออัปเดตแคช PWA
