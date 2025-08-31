import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "โทรศัพท์",
      content: "02-XXX-XXXX",
      subContent: "โทรได้ตลอด 24 ชั่วโมง"
    },
    {
      icon: Mail,
      title: "อีเมล",
      content: "info@thaispalounge.com",
      subContent: "ตอบกลับภายใน 2 ชั่วโมง"
    },
    {
      icon: MapPin,
      title: "ที่อยู่",
      content: "123 ถนนสุขุมวิท แขวงคลองเตย",
      subContent: "กรุงเทพมหานคร 10110"
    },
    {
      icon: Clock,
      title: "เวลาทำการ",
      content: "09:00 - 22:00 น.",
      subContent: "เปิดทุกวัน"
    }
  ];

  const socialMedia = [
    {
      icon: Facebook,
      name: "Facebook",
      color: "bg-blue-600",
      handle: "@thaispalounge"
    },
    {
      icon: Instagram,
      name: "Instagram",
      color: "bg-pink-600",
      handle: "@thaispalounge"
    },
    {
      icon: MessageCircle,
      name: "Line",
      color: "bg-green-500",
      handle: "@thaispalounge"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            ติดต่อเรา
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            ติดต่อสอบถาม
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            พร้อมให้บริการและตอบคำถามทุกเวลา ติดต่อเราได้ทุกช่องทาง
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">ข้อมูลการติดต่อ</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="border-border/50 hover:shadow-soft transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-primary/10 rounded-full">
                          <info.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                          <p className="text-foreground font-medium">{info.content}</p>
                          <p className="text-sm text-muted-foreground">{info.subContent}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">ติดตามเรา</h3>
              <div className="flex flex-wrap gap-4">
                {socialMedia.map((social, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="flex items-center space-x-3 p-4 h-auto border-border hover:bg-primary/5 hover:border-primary/30 transition-all duration-300"
                  >
                    <div className={`p-2 rounded-full text-white ${social.color}`}>
                      <social.icon className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-foreground">{social.name}</div>
                      <div className="text-sm text-muted-foreground">{social.handle}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Map & Quick Contact */}
          <div className="space-y-8">
            {/* Map Placeholder */}
            <Card className="overflow-hidden border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-primary" />
                  แผนที่
                </CardTitle>
                <CardDescription>
                  ตำแหน่งร้านสปาของเรา
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-64 bg-muted/30 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10"></div>
                  <div className="text-center z-10">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                    <p className="text-foreground font-medium">สถาบันการนวดบำบาด</p>
                    <p className="text-sm text-muted-foreground">123 ถนนสุขุมวิท แขวงคลองเตย</p>
                    <p className="text-sm text-muted-foreground">กรุงเทพมหานคร 10110</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>การติดต่อด่วน</CardTitle>
                <CardDescription>
                  ช่องทางติดต่อเพื่อการบริการที่รวดเร็ว
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 text-lg font-semibold"
                >
                  <Phone className="w-5 h-5 mr-3" />
                  โทรจองเลย
                </Button>
                
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-14 border-primary/30 text-primary hover:bg-primary/5"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Line
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-14 border-primary/30 text-primary hover:bg-primary/5"
                  >
                    <Facebook className="w-5 h-5 mr-2" />
                    Facebook
                  </Button>
                </div>

                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                  <h4 className="font-semibold text-foreground mb-2">เวลาตอบกลับ</h4>
                  <p className="text-sm text-muted-foreground">
                    📞 โทรศัพท์: ตอบทันที<br />
                    💬 Line/Facebook: ภายใน 15 นาที<br />
                    📧 อีเมล: ภายใน 2 ชั่วโมง
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;