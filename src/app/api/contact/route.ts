import { Resend } from 'resend'
import { contactSchema } from '@/lib/validations/contact'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const result = contactSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: 'ข้อมูลไม่ถูกต้อง' },
        { status: 400 }
      )
    }

    const { name, email, message } = result.data

    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not defined');
      return NextResponse.json(
        { success: false, error: 'ระบบส่งอีเมลไม่พร้อมใช้งาน (Missing API Key)' },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY)

    await resend.emails.send({
      from: 'Contact Form <onboarding@resend.dev>',
      to: process.env.CONTACT_RECEIVER_EMAIL || 'admin@example.com',
      subject: `New Contact Message from ${name}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong> ${message}</p>`,
    })

    return NextResponse.json({ success: true, data: {} })
  } catch (error) {
    console.error('Contact API Error:', error)
    return NextResponse.json(
      { success: false, error: 'เกิดข้อผิดพลาดในการส่งข้อมูล' },
      { status: 500 }
    )
  }
}
