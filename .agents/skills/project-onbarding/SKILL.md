---
name: project-onboarding
description: Use when a new developer asks about setup project. How to get started, what teck stack is used. Triggers on "โปรเจกต์ตั้งค่าอย่าวไร", "โปรเจกต์นี้เริ่มต้นอย่างไร". or any orientation question from someone unfamiliar with the codebase.
compatibility: Use Node.js 22+
license: MIT
metadata:
  authors: Chanidapha B.
  version: 1.0.0
---

## First-Time Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy env
cp .env.example .env

# 3. Pull DB Schema (Prisma ORM)
npx prisma db pull

# 4. Generate Prisma Client
npx prisma generate

# 5. Check lint
npm run lint
```

## Gotchas

- ต้องติดตั้ง และปิด Docker Desktop ไว้
- ให้อธิบายการรันโปรเจกต์ และให้ใช้คำสั่ง `npm run dev`
- อย่าลืม copy ไฟล์ .env.example เป็น .env ด้วย

## Output

- ถ้าถามการ Setup ให้ตอบเป็นในรูปแบบของตาราง และอ่านง่าย