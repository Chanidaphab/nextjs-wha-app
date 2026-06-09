import { Mail, Phone, Clock } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import ContactForm from './contact-form'

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">ติดต่อเรา</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            หากคุณมีคำถามหรือต้องการความช่วยเหลือ กรุณากรอกแบบฟอร์มด้านล่าง และเราจะติดต่อกลับโดยเร็วที่สุด
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-8 md:gap-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">อีเมล</p>
                  <p className="text-sm text-muted-foreground">contact@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">เบอร์โทรศัพท์</p>
                  <p className="text-sm text-muted-foreground">02-xxx-xxxx</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">เวลาทำการ</p>
                  <p className="text-sm text-muted-foreground">จันทร์ - ศุกร์ 09:00 - 18:00 น.</p>
                </div>
              </div>
            </div>

            <Separator />

            <p className="text-sm text-muted-foreground">
              เรายินดีรับฟังคำแนะนำและข้อเสนอแนะของคุณ เพื่อนำมาปรับปรุงการบริการให้ดียิ่งขึ้น 
              สามารถส่งข้อความถึงเราได้โดยตรงผ่านแบบฟอร์มด้านข้าง
            </p>
          </div>

          <div className="bg-card p-6 md:p-8 rounded-xl border shadow-sm">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
