"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Textarea } from "../components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Send, Zap } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section
      id="contact"
      className="py-32 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden"
    >
      <div className="absolute top-20 left-10 w-60 h-60 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full animate-pulse blur-3xl"></div>
      <div
        className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-teal-500/10 to-emerald-500/10 rounded-full animate-pulse blur-3xl"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-emerald-400/5 to-teal-400/5 rounded-full animate-spin blur-3xl"
        style={{ animationDuration: "30s" }}
      ></div>

      <div className="absolute top-40 right-1/4 w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full animate-ping opacity-20"></div>
      <div
        className="absolute bottom-40 left-1/4 w-6 h-6 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full animate-ping opacity-15"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-24">
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 backdrop-blur-sm rounded-full px-8 py-4 mb-8 border border-emerald-500/20 shadow-lg hover:scale-105 transition-transform duration-300">
            <Zap className="w-6 h-6 text-emerald-600" />
            <span className="text-emerald-700 font-bold text-lg">Contact Information</span>
          </div>
          <h2 className="font-serif font-bold text-6xl md:text-7xl mb-10 text-slate-800">
            Get in{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <div className="max-w-5xl mx-auto backdrop-blur-sm bg-white/60 rounded-3xl p-8 border border-emerald-200/50 shadow-xl">
            <p className="text-xl text-slate-700 leading-relaxed">
              We're here to help and answer any questions you might have. We look forward to hearing from you.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-700 overflow-hidden relative bg-gradient-to-br from-white to-slate-50/80 hover:scale-105">
            <CardHeader className="text-center pb-6 pt-8">
              <CardTitle className="font-serif text-3xl text-balance mb-4 text-slate-800">Send us a Message</CardTitle>
              <CardDescription className="text-pretty text-lg leading-relaxed text-slate-600">
                Fill out the form below and we'll get back to you soon
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-lg font-semibold text-slate-800">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="text-lg py-4 border-2 border-emerald-200 focus:border-emerald-500"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-lg font-semibold text-slate-800">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                      className="text-lg py-4 border-2 border-emerald-200 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-lg font-semibold text-slate-800">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      className="text-lg py-4 border-2 border-emerald-200 focus:border-emerald-500"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="subject" className="text-lg font-semibold text-slate-800">
                      Subject *
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="What is this regarding?"
                      className="text-lg py-4 border-2 border-emerald-200 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="message" className="text-lg font-semibold text-slate-800">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    className="text-lg border-2 border-emerald-200 focus:border-emerald-500"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-bold py-8 text-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 border border-white/20"
                >
                  <Send className="w-6 h-6 mr-3" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-700 overflow-hidden relative bg-gradient-to-br from-white to-slate-50/80 hover:scale-105">
              <CardHeader className="text-center pb-6 pt-8">
                <CardTitle className="font-serif text-3xl text-balance mb-4 text-slate-800">
                  Contact Information
                </CardTitle>
                <CardDescription className="text-pretty text-lg leading-relaxed text-slate-600">
                  Reach out to us through any of these channels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8 px-8 pb-8">
                <div className="flex items-start gap-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-slate-800">Address</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      569 Kaiser Dr, Mississauga
                      <br />
                      ON, L5W 1V8, Canada
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-6 border border-teal-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-slate-800">Phone Numbers</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      905-581-8185
                      <br />
                      647-780-7743
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-slate-800">Email</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      info@ghousiamcc.com
                      <br />
                      ghousiamcc@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-6 border border-teal-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-600 to-emerald-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Clock className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-slate-800">Office Hours</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      Monday - Friday: 9:00 AM - 6:00 PM
                      <br />
                      Saturday - Sunday: 10:00 AM - 4:00 PM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-700 overflow-hidden relative bg-gradient-to-br from-white to-slate-50/80 hover:scale-105">
              <CardContent className="p-0">
                <div className="h-64 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-30">
                    <img
                      src="/images/mosque-architecture.png"
                      alt="Mosque Location"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center relative z-10 bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-emerald-200/50">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <MapPin className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-xl font-bold text-slate-800 mb-2">Visit Our Location</p>
                    <p className="text-lg text-slate-600">569 Kaiser Dr, Mississauga, ON</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
