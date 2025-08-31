import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, CreditCard, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Booking = () => {
  const [bookingStep, setBookingStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    notes: ""
  });
  const { toast } = useToast();

  const services = [
    { id: "thai-massage", name: "นวดแผนไทยโบราณ", price: 800, duration: "90 นาที" },
    { id: "aromatherapy", name: "อโรมาเธอราปี", price: 1200, duration: "120 นาที" },
    { id: "facial", name: "ดูแลผิวหน้า", price: 1500, duration: "100 นาที" }
  ];

  const timeSlots = [
    "09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00", "19:30"
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNextStep = () => {
    if (bookingStep < 3) {
      setBookingStep(bookingStep + 1);
    }
  };

  const handleBooking = () => {
    toast({
      title: "การจองสำเร็จ!",
      description: "เราจะติดต่อกลับไปยืนยันการจองในไม่ช้า",
    });
    setBookingStep(4);
  };

  const selectedService = services.find(s => s.id === formData.service);

  return (
    <section id="booking" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            จองคิวออนไลน์
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            จองบริการสปา
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            จองคิวล่วงหน้าได้ง่ายๆ เพียงไม่กี่ขั้นตอน
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center space-x-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    bookingStep >= step 
                      ? 'bg-primary border-primary text-primary-foreground' 
                      : 'border-border text-muted-foreground'
                  } transition-all duration-300`}>
                    {bookingStep > step ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <span className="font-semibold">{step}</span>
                    )}
                  </div>
                  {step < 3 && (
                    <div className={`w-16 h-0.5 ${
                      bookingStep > step ? 'bg-primary' : 'bg-border'
                    } transition-all duration-300`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Booking Steps */}
          <Card className="shadow-card border-border/50">
            {bookingStep === 1 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-primary" />
                    เลือกบริการและวันเวลา
                  </CardTitle>
                  <CardDescription>
                    เลือกบริการที่ต้องการและวันเวลาที่สะดวก
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="service">บริการ</Label>
                    <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="เลือกบริการ" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service.id} value={service.id}>
                            <div className="flex items-center justify-between w-full">
                              <span>{service.name}</span>
                              <span className="text-primary font-semibold ml-4">
                                {service.price} บาท ({service.duration})
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">วันที่</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time">เวลา</Label>
                      <Select value={formData.time} onValueChange={(value) => handleInputChange('time', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="เลือกเวลา" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time} น.
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button 
                    onClick={handleNextStep}
                    disabled={!formData.service || !formData.date || !formData.time}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    ถัดไป
                  </Button>
                </CardContent>
              </>
            )}

            {bookingStep === 2 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-primary" />
                    ข้อมูลการติดต่อ
                  </CardTitle>
                  <CardDescription>
                    กรุณากรอกข้อมูลเพื่อยืนยันการจอง
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">ชื่อ-นามสกุล</Label>
                    <Input
                      id="name"
                      placeholder="กรอกชื่อ-นามสกุล"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">เบอร์โทรศัพท์</Label>
                      <Input
                        id="phone"
                        placeholder="0XX-XXX-XXXX"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">อีเมล (ไม่บังคับ)</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">หมายเหตุ (ไม่บังคับ)</Label>
                    <Textarea
                      id="notes"
                      placeholder="ข้อความเพิ่มเติม เช่น อาการพิเศษ, ความต้องการ"
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button 
                      variant="outline" 
                      onClick={() => setBookingStep(1)}
                      className="flex-1"
                    >
                      ย้อนกลับ
                    </Button>
                    <Button 
                      onClick={handleNextStep}
                      disabled={!formData.name || !formData.phone}
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      ถัดไป
                    </Button>
                  </div>
                </CardContent>
              </>
            )}

            {bookingStep === 3 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-primary" />
                    ยืนยันการจองและชำระเงิน
                  </CardTitle>
                  <CardDescription>
                    ตรวจสอบข้อมูลและชำระเงินเพื่อยืนยันการจอง
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Booking Summary */}
                  <div className="bg-muted/30 rounded-lg p-6 space-y-4">
                    <h3 className="font-semibold text-lg text-foreground">สรุปการจอง</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">บริการ:</span>
                        <span className="font-medium">{selectedService?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">วันที่:</span>
                        <span className="font-medium">{formData.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">เวลา:</span>
                        <span className="font-medium">{formData.time} น.</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">ระยะเวลา:</span>
                        <span className="font-medium">{selectedService?.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">ลูกค้า:</span>
                        <span className="font-medium">{formData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">เบอร์โทร:</span>
                        <span className="font-medium">{formData.phone}</span>
                      </div>
                      <div className="border-t border-border pt-2 mt-4">
                        <div className="flex justify-between text-lg font-bold">
                          <span>ราคารวม:</span>
                          <span className="text-primary">{selectedService?.price} บาท</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg text-foreground">วิธีการชำระเงิน</h3>
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground">QR Code Payment</h4>
                          <p className="text-sm text-muted-foreground">ชำระผ่าน QR Code PromptPay</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-primary text-primary-foreground">แนะนำ</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button 
                      variant="outline" 
                      onClick={() => setBookingStep(2)}
                      className="flex-1"
                    >
                      ย้อนกลับ
                    </Button>
                    <Button 
                      onClick={handleBooking}
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      ยืนยันและชำระเงิน
                    </Button>
                  </div>
                </CardContent>
              </>
            )}

            {bookingStep === 4 && (
              <CardContent className="text-center py-12">
                <div className="max-w-md mx-auto space-y-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">การจองสำเร็จ!</h3>
                  <p className="text-muted-foreground">
                    เราได้รับการจองของคุณแล้ว เราจะติดต่อกลับไปยืนยันการจองภายใน 15 นาที
                  </p>
                  <Button 
                    onClick={() => {
                      setBookingStep(1);
                      setFormData({
                        service: "",
                        date: "",
                        time: "",
                        name: "",
                        phone: "",
                        email: "",
                        notes: ""
                      });
                    }}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    จองบริการใหม่
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Booking;