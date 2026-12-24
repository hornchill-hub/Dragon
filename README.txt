dragon - Version 0.2
====================
วันที่แพ็ก: 2026-12-25
โปรเจกต์แยกสำหรับเซตลิสต์คอนเสิร์ต Dragon and The Sun 2027 (ธีม Obsidian & Champagne Gold เข้าชุดกับ HC Live Beta 17)

สิ่งใหม่และสิ่งที่แก้ไขใน v0.2:
- เพิ่มตัวกันชน chordSyncEpoch ป้องกันอาการ Race Condition เมื่อกดเปลี่ยนชื่อเพลงเร็วๆ ระหว่างกำลังโหลดคอร์ดจาก Drive
- เพิ่ม URL.revokeObjectURL() ล้าง Blob URL เก่าอัตโนมัติเมื่อกดรีเฟรชคอร์ด (↻) ป้องกันหน่วยความจำค้าง
- แก้คำผิดเพลง 8.3 เป็น "มือที่ไร้ไออุ่น" และปรับข้อความ #emptyMsg ให้ตรงกับหน้าจริง
- ล้าง CSS, ตัวแปร :root, โค้ด JS และ HTML ที่ไม่จำเป็นออกทั้งหมด (0 dead code)

วิธีอัปโหลดขึ้น GitHub Pages:
1. แตกไฟล์ ZIP แล้วอัปโหลดทับที่ https://github.com/hornchill-hub/Dragon/upload/main
2. กด Commit changes รอ 1-2 นาทีแล้วเปิดที่ https://hornchill-hub.github.io/Dragon/
