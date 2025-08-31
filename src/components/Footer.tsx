import { Leaf, Heart, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-primary rounded-full">
                <Leaf className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">สถาบันการนวดบำบาด</span>
            </div>
            <p className="text-background/80 leading-relaxed">
              ประสบการณ์สปาและการนวดบำบาดแบบไทยแท้ ด้วยมือผู้เชี่ยวชาญกว่า 10 ปี
            </p>
            <div className="flex items-center space-x-2 text-primary">
              <Heart className="w-4 h-4 fill-current" />
              <span className="text-sm">ดูแลด้วยใจ บริการด้วยรัก</span>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">บริการของเรา</h3>
            <ul className="space-y-2 text-background/80">
              <li>นวดแผนไทยโบราณ</li>
              <li>อโรมาเธอราปี</li>
              <li>ดูแลผิวหน้า</li>
              <li>นวดเพื่อสุขภาพ</li>
              <li>สปาแพ็คเกจ</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">ลิงค์ด่วน</h3>
            <ul className="space-y-2 text-background/80">
              <li><a href="#home" className="hover:text-primary transition-colors">หน้าหลัก</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">บริการ</a></li>
              <li><a href="#booking" className="hover:text-primary transition-colors">จองคิว</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">ติดต่อ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">นโยบายความเป็นส่วนตัว</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">ติดต่อเรา</h3>
            <div className="space-y-3 text-background/80">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary" />
                <span>02-XXX-XXXX</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary" />
                <span>info@thaispalounge.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="leading-relaxed">
                  123 ถนนสุขุมวิท แขวงคลองเตย<br />
                  กรุงเทพมหานคร 10110
                </span>
              </div>
            </div>
            
            <div className="pt-4">
              <p className="text-sm text-background/60">
                เปิดบริการทุกวัน<br />
                09:00 - 22:00 น.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-background/60 text-sm">
            © 2024 สถาบันการนวดบำบาด. สงวนลิขสิทธิ์.
          </p>
          <p className="text-background/60 text-sm mt-4 md:mt-0">
            พัฒนาด้วย ❤️ เพื่อสุขภาพและความผ่อนคลายของคุณ
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;