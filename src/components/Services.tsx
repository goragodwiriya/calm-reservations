import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Star, Heart, Zap } from "lucide-react";
import spaMassage from "@/assets/spa-massage.jpg";
import spaAromatherapy from "@/assets/spa-aromatherapy.jpg";
import spaFacial from "@/assets/spa-facial.jpg";

const Services = () => {
  const services = [
    {
      id: 1,
      name: "นวดแผนไทยโบราณ",
      description: "นวดบำบาดแบบไทยแท้ ช่วยคลายกล้ามเนื้อและเพิ่มการไหลเวียนโลหิต",
      price: "800 บาท",
      duration: "90 นาที",
      image: spaMassage,
      popular: true,
      benefits: ["คลายความเครียด", "เพิ่มความยืดหยุ่น", "ลดอาการปวดเมื่อย"]
    },
    {
      id: 2,
      name: "อโรมาเธอราปี",
      description: "การบำบาดด้วยน้ำมันหอมระเหย เพื่อความผ่อนคลายและสมดุลจิตใจ",
      price: "1,200 บาท",
      duration: "120 นาที",
      image: spaAromatherapy,
      popular: false,
      benefits: ["ผ่อนคลายจิตใจ", "ลดความวิตกกังวล", "ปรับสมดุลฮอร์โมน"]
    },
    {
      id: 3,
      name: "ดูแลผิวหน้า",
      description: "บริการดูแลผิวหน้าครบวงจร ด้วยผลิตภัณฑ์ธรรมชาติ",
      price: "1,500 บาท",
      duration: "100 นาที",
      image: spaFacial,
      popular: false,
      benefits: ["หน้าใส", "ลดริ้วรอย", "กระชับผิว"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-section">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            บริการของเรา
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            บริการสปาครบครัน
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            เลือกบริการที่เหมาะกับความต้องการของคุณ ด้วยมือผู้เชี่ยวชาญและผลิตภัณฑ์คุณภาพ
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card 
              key={service.id} 
              className="overflow-hidden group hover:shadow-card transition-all duration-500 hover:-translate-y-2 bg-gradient-card border-border/50"
            >
              {/* Service Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {service.popular && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground border-0">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    ยอดนิยม
                  </Badge>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {service.name}
                  </CardTitle>
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="w-4 h-4 mr-1" />
                    <span className="text-sm">{service.duration}</span>
                  </div>
                </div>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Benefits */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground flex items-center">
                    <Heart className="w-4 h-4 mr-2 text-primary" />
                    ประโยชน์
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {service.benefits.map((benefit, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="text-xs bg-primary/10 text-primary border-primary/20"
                      >
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <span className="text-2xl font-bold text-primary">{service.price}</span>
                  </div>
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 group/btn"
                  >
                    <Zap className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    จองเลย
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            ไม่แน่ใจว่าจะเลือกบริการไหน? ปรึกษาเราได้เลย
          </p>
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-full font-semibold"
          >
            ปรึกษาฟรี
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;