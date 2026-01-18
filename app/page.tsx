'use client';

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Calendar, 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  Stethoscope, 
  ShieldCheck, 
  Award,
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const SERVICES = [
  {
    title: "General Dentistry",
    description: "Comprehensive check-ups, cleanings, and preventive care for all ages.",
    icon: <Stethoscope className="w-8 h-8" />,
  },
  {
    title: "Cosmetic Dentistry",
    description: "Smile makeovers, teeth whitening, and veneers to enhance your natural beauty.",
    icon: <Award className="w-8 h-8" />,
  },
  {
    title: "Orthodontics",
    description: "Braces and clear aligners to straighten teeth and correct bite issues.",
    icon: <ShieldCheck className="w-8 h-8" />,
  },
  {
    title: "Dental Implants",
    description: "Permanent solutions for missing teeth that look and feel natural.",
    icon: <CheckCircle2 className="w-8 h-8" />,
  },
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
];

const REVIEWS = [
  {
    name: "Rahul Sharma",
    rating: 5,
    comment: "Dr. Nishtha is incredibly professional. The clinic is spotless and the treatment was painless.",
    date: "2 months ago"
  },
  {
    name: "Priya Patel",
    rating: 5,
    comment: "Best dental experience in Bhopal. Highly recommend for anyone looking for quality care.",
    date: "1 month ago"
  },
  {
    name: "Amit Verma",
    rating: 5,
    comment: "Very friendly staff and modern equipment. My root canal was handled very smoothly.",
    date: "3 weeks ago"
  }
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Announcement Bar */}
      <div className="bg-primary text-white py-2 px-4 text-center text-sm font-medium">
        New Patients Welcome! Same-Day Appointments Available. Call 070001 54289
      </div>

      {/* Header */}
      <header 
        className={cn(
          "sticky top-0 z-50 transition-all duration-300 w-full",
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-white py-5"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Stethoscope className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary leading-none">Dent and Health Hub</h1>
              <p className="text-[10px] uppercase tracking-widest text-secondary font-semibold">Where Smiles Begin</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Home', 'About', 'Services', 'Gallery', 'Reviews', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <a href="tel:07000154289" className="flex items-center gap-2 text-primary font-semibold">
              <Phone className="w-4 h-4" />
              <span>070001 54289</span>
            </a>
            <a 
              href="#contact"
              className="bg-secondary hover:bg-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-emerald-100"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-6 text-center">
              {['Home', 'About', 'Services', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-2xl font-bold text-slate-800"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 bg-primary text-white py-4 rounded-xl font-bold text-center"
              >
                Book Appointment
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-24 lg:pb-40 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50 -z-10 rounded-bl-[100px] hidden lg:block" />
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-primary" />
              <span>5.0 Rated Dental Clinic in Bhopal</span>
            </div>
            <h2 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
              Your Journey to a <span className="text-primary">Perfect Smile</span> Starts Here
            </h2>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Experience premium dental care with Dr. Nishtha Gautam Tiwari. We combine advanced technology with a gentle touch to give you the smile you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className="bg-primary hover:bg-blue-800 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200"
              >
                Book Your Visit <ChevronRight className="w-5 h-5" />
              </a>
              <a 
                href="#services"
                className="border-2 border-slate-200 hover:border-primary hover:text-primary px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2"
              >
                View Services
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-8">
              <div>
                <p className="text-3xl font-bold text-slate-900">62+</p>
                <p className="text-sm text-slate-500">Google Reviews</p>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <p className="text-3xl font-bold text-slate-900">10+</p>
                <p className="text-sm text-slate-500">Years Experience</p>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <p className="text-3xl font-bold text-slate-900">5k+</p>
                <p className="text-sm text-slate-500">Happy Patients</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Dental Clinic" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="bg-secondary/10 p-3 rounded-full">
                  <Clock className="text-secondary w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Emergency Care</p>
                  <p className="text-xs text-slate-500">Available 24/7 for patients</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h3>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Comprehensive Dental Solutions</h2>
            <p className="text-slate-600">We offer a wide range of dental services using the latest technology to ensure the best outcomes for our patients.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100"
              >
                <div className="text-primary mb-6 bg-blue-50 w-16 h-16 flex items-center justify-center rounded-2xl">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold mb-4 text-slate-900">{service.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href="#" className="text-primary font-bold text-sm flex items-center gap-2 group">
                  Learn More <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img 
                src="https://i.postimg.cc/HcH5Hp1t/doctor-placeholder.jpg" 
                alt="Dr. Nishtha Gautam Tiwari" 
                className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur p-6 rounded-2xl border border-white/20">
                <p className="text-primary font-bold text-xl">Dr. Nishtha Gautam Tiwari</p>
                <p className="text-slate-600 text-sm">Founder & Lead Dentist</p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Meet the Expert</h3>
            <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">Personalized Care from Bhopal's Leading Dentist</h2>
            <p className="text-slate-600 mb-6 text-lg leading-relaxed">
              At Dent & Health Hub, we believe that every smile is unique. Dr. Nishtha Gautam Tiwari founded this clinic with a vision to provide multi-disciplinary dental care that is both high-tech and high-touch.
            </p>
            <div className="space-y-4 mb-10">
              {[
                "Gold Medalist in Dental Surgery",
                "Specialist in Advanced Implantology",
                "Certified Cosmetic Smile Designer",
                "Member of Indian Dental Association"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-secondary/20 p-1 rounded-full">
                    <CheckCircle2 className="text-secondary w-5 h-5" />
                  </div>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <button className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-blue-100">
              Read Full Biography
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Our Clinic</h3>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Clinic Gallery</h2>
            <p className="text-slate-600">Take a look at our modern facilities and the smiles we've helped create.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="relative aspect-square rounded-3xl overflow-hidden shadow-md group"
              >
                <img 
                  src={img} 
                  alt={`Gallery image ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 p-3 rounded-full">
                    <ChevronRight className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a 
              href="https://share.google/sv4atAiynquNo1mJz" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-100"
            >
              View Full Album on Google Photos
            </a>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Patients Say</h2>
            <div className="flex items-center justify-center gap-1 mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />)}
            </div>
            <p className="text-blue-100">5.0 Average Rating based on 62+ Google Reviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/20">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="italic mb-6 text-lg">"{review.comment}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold">{review.name}</span>
                  <span className="text-sm text-blue-200">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="https://www.google.com/search?q=Dent+%26+Health+Hub+Bhopal+reviews" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-colors"
            >
              View All Google Reviews
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-20">
                <h2 className="text-4xl font-bold text-slate-900 mb-8">Get In Touch</h2>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="bg-blue-50 p-4 rounded-2xl text-primary">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 mb-1">Our Location</p>
                      <p className="text-slate-600">1st Floor Above Bikaner Sweets,<br />Infront of Bank of Baroda, Neelbad,<br />Bhopal, Madhya Pradesh 462044</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="bg-blue-50 p-4 rounded-2xl text-primary">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 mb-1">Phone Number</p>
                      <p className="text-slate-600">070001 54289</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="bg-blue-50 p-4 rounded-2xl text-primary">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 mb-1">Working Hours</p>
                      <p className="text-slate-600">Mon - Sat: 10:00 AM - 8:00 PM<br />Sunday: By Appointment Only</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 flex gap-4">
                  <a 
                    href="https://www.instagram.com/denthealthhub?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-slate-100 p-3 rounded-full hover:bg-primary hover:text-white transition-all"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="bg-slate-100 p-3 rounded-full hover:bg-primary hover:text-white transition-all">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="bg-slate-100 p-3 rounded-full hover:bg-primary hover:text-white transition-all">
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <div className="bg-slate-50 p-12 lg:p-20">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Full Name</label>
                      <input type="text" className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Phone Number</label>
                      <input type="tel" className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="+91 00000 00000" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Service Interested In</label>
                    <select className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none bg-white">
                      <option>General Checkup</option>
                      <option>Cosmetic Dentistry</option>
                      <option>Orthodontics</option>
                      <option>Dental Implants</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Message</label>
                    <textarea rows={4} className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="How can we help you?"></textarea>
                  </div>
                  <a 
                    href="https://wa.me/917000154289"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#25D366] text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-green-100 hover:bg-[#20ba5a] transition-all flex items-center justify-center gap-3"
                  >
                    <MessageCircle className="w-6 h-6 fill-white" />
                    Chat on WhatsApp
                  </a>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-primary p-2 rounded-lg">
                  <Stethoscope className="text-white w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white leading-none">Dent and Health Hub</h1>
                  <p className="text-[10px] uppercase tracking-widest text-secondary font-semibold">Where Smiles Begin</p>
                </div>
              </div>
              <p className="text-slate-400 max-w-md mb-8">
                Providing world-class dental care in the heart of Bhopal. Our mission is to make high-quality dental treatments accessible and comfortable for everyone.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Legal</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:row justify-between items-center gap-4 text-slate-500 text-sm">
            <p>© 2024 Dent and Health Hub. All rights reserved.</p>
            <p>www.dentandhealthhub.com</p>
            <p>Designed with ❤️ for Bhopal</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
