import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { supabase } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Github, Send, Calendar } from "lucide-react";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 100 });
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simpan dulu data ke Supabase
    const { error } = await supabase.from("messages").insert([
      {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      },
    ]);

    if (error) {
      console.error(error);
      alert("❌ Gagal mengirim pesan");
    } else {
      alert("✅ Pesan berhasil dikirim!");

      // Kirim ke WhatsApp untuk notifikasi langsung
      const whatsappText = encodeURIComponent(
        `Halo, saya ${formData.firstName} ${formData.lastName}.\nEmail: ${formData.email}\nSubjek: ${formData.subject}\nPesan: ${formData.message}`
      );
      window.open(`https://wa.me/6283872373094?text=${whatsappText}`, "_blank");

      // Reset form setelah semua proses
      setFormData({ firstName: "", lastName: "", email: "", subject: "", message: "" });
    }

    setLoading(false);
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "ilhamhakiki2304@gmail.com", link: "mailto:ilhamhakiki2304@gmail.com" },
    { icon: Phone, label: "Phone", value: "083872373094", link: "tel:+6283872373094" },
    { icon: MapPin, label: "Location", value: "Kabupaten Nganjuk, Indonesia", link: "#" },
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", username: "IlhamSKie-10", link: "https://github.com/IlhamSKie-10" },
  ];

  return (
    <section className="section-professional bg-gradient-hero">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's Work Together</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Ready to bring your next project to life? I'd love to hear about your ideas and discuss how we can create something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <Card className="card-professional p-8" data-aos="fade-right">
            <h3 className="text-2xl font-semibold text-primary mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" value={formData.firstName} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" value={formData.lastName} onChange={handleChange} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" value={formData.email} onChange={handleChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" value={formData.subject} onChange={handleChange} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={5} value={formData.message} onChange={handleChange} required />
              </div>

              <Button className="btn-hero w-full group" type="submit" disabled={loading}>
                <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8" data-aos="fade-left">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">Get In Touch</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a key={index} href={info.link} className="flex items-center space-x-4 text-white/90 hover:text-accent transition-colors duration-300 group">
                    <div className="p-3 bg-white/10 rounded-lg group-hover:bg-accent/20 transition-colors duration-300">
                      <info.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm text-white/70">{info.label}</div>
                      <div className="font-medium">{info.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-white mb-4">Connect Online</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a key={index} href={social.link} target="_blank" rel="noopener noreferrer" className="group">
                    <div className="p-3 bg-white/10 rounded-lg hover:bg-accent/20 transition-all duration-300 group-hover:scale-110">
                      <social.icon className="h-5 w-5 text-white group-hover:text-accent transition-colors duration-300" />
                    </div>
                  </a>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                {socialLinks.map((social, index) => (
                  <div key={index} className="text-sm text-white/70">
                    <span className="text-white/50">{social.label}:</span>{" "}
                    <span className="text-white/90">{social.username}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <Button className="btn-outline-hero w-full group">
                <Calendar className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Schedule a Call
              </Button>
            </div>

            <div className="p-6 bg-white/5 rounded-lg border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-3">Availability</h4>
              <div className="space-y-2 text-sm text-white/80">
                <div className="flex justify-between">
                  <span>Response Time:</span>
                  <span className="text-accent">Within 24 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Time Zone:</span>
                  <span>WIB (UTC+7)</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className="text-green-400">Available for new projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
