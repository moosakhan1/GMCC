"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { Heart, Target, DollarSign, Mail, Phone, Globe, Zap } from "lucide-react"

const donationAmounts = [50, 100, 150, 200, 500, 1000]

const funds = ["JAME SYEDNA ALI (A.S)", "GMCC OPERATIONS", "ZAKAT", "SADQA", "FOOD BANK"]

export function DonationsSection() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState("")
  const [selectedFund, setSelectedFund] = useState("")
  const [donationType, setDonationType] = useState("one-time")

  return (
    <section
      id="donations"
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
            <span className="text-emerald-700 font-bold text-lg">Support Our Mission</span>
          </div>
          <h2 className="font-serif font-bold text-6xl md:text-7xl mb-10 text-slate-800">
            Support the{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
              Sacred Mission
            </span>
          </h2>
          <div className="max-w-5xl mx-auto backdrop-blur-sm bg-white/60 rounded-3xl p-8 border border-emerald-200/50 shadow-xl">
            <p className="text-3xl font-bold text-emerald-800 mb-6">MASJID JAME SYEDNA ALI (A.S.)</p>
            <p className="text-xl text-slate-700 leading-relaxed">
              A Project of Ghousia Muslim Community Centre - Join us in building a sacred space where our community can
              gather, learn, and pray.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Card className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-700 overflow-hidden relative bg-gradient-to-br from-white to-slate-50/80 hover:scale-105">
            <CardHeader className="text-center pb-6 pt-8">
              <CardTitle className="font-serif text-3xl text-balance mb-4 text-slate-800">
                Donation Information
              </CardTitle>
              <CardDescription className="text-pretty text-lg leading-relaxed text-slate-600">
                Your contribution makes a difference in our community
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 px-8 pb-8">
              <div className="flex gap-2">
                <Button
                  variant={donationType === "one-time" ? "default" : "outline"}
                  onClick={() => setDonationType("one-time")}
                  className={`flex-1 font-semibold py-3 ${donationType === "one-time" ? "bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600" : "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white"}`}
                >
                  One-Time
                </Button>
                <Button
                  variant={donationType === "monthly" ? "default" : "outline"}
                  onClick={() => setDonationType("monthly")}
                  className={`flex-1 font-semibold py-3 ${donationType === "monthly" ? "bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600" : "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white"}`}
                >
                  Monthly
                </Button>
                <Button
                  variant={donationType === "yearly" ? "default" : "outline"}
                  onClick={() => setDonationType("yearly")}
                  className={`flex-1 font-semibold py-3 ${donationType === "yearly" ? "bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600" : "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white"}`}
                >
                  Yearly
                </Button>
              </div>

              <div className="space-y-6">
                <Label className="text-xl font-bold text-slate-800">Enter Amount</Label>
                <div className="flex items-center gap-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-200/50">
                  <span className="text-2xl font-bold text-emerald-600">USD</span>
                  <Input
                    type="number"
                    placeholder="50"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value)
                      setSelectedAmount(null)
                    }}
                    className="text-xl font-semibold border-0 bg-transparent focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {donationAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant={selectedAmount === amount ? "default" : "outline"}
                      onClick={() => {
                        setSelectedAmount(amount)
                        setCustomAmount(amount.toString())
                      }}
                      className={`text-lg font-bold py-4 ${selectedAmount === amount ? "bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600" : "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white"}`}
                    >
                      ${amount}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-xl font-bold text-slate-800">Select Fund</Label>
                <Select value={selectedFund} onValueChange={setSelectedFund}>
                  <SelectTrigger className="text-lg font-semibold py-4 border-2 border-emerald-200 focus:border-emerald-500">
                    <SelectValue placeholder="Select Fund" />
                  </SelectTrigger>
                  <SelectContent>
                    {funds.map((fund) => (
                      <SelectItem key={fund} value={fund} className="text-lg font-semibold">
                        {fund}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-bold py-8 text-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 border border-white/20"
              >
                <Heart className="w-6 h-6 mr-3" />
                Donate Now
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-700 overflow-hidden relative bg-gradient-to-br from-emerald-600 to-teal-500 text-white hover:scale-105">
              <CardContent className="p-8 relative z-10">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-2xl mb-2">Total Funds Required</h3>
                    <p className="text-4xl font-bold text-yellow-300">$5.5 Million</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-2xl mb-2">Urgent Funds Needed</h3>
                    <p className="text-4xl font-bold text-yellow-300">$200,000</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-700 overflow-hidden relative bg-gradient-to-br from-white to-slate-50/80 hover:scale-105">
              <CardContent className="p-8">
                <div className="prose prose-lg max-w-none">
                  <p className="text-xl text-slate-700 text-pretty leading-relaxed mb-6">
                    Join us in building Jamiya Syedina Ali (a.s.), a sacred space devoted to prayer, learning, and
                    service for the Muslim community of Ontario. Your donation—no matter the size—helps establish a
                    spiritual home rooted in the legacy of Syedina Ali (a.s.), where families can worship, children can
                    learn the Qur'an, and the needy can find support.
                  </p>
                  <p className="text-xl text-slate-700 text-pretty leading-relaxed mb-8">
                    Be part of this sadaqah jariyah; give today and earn reward that lasts forever.
                  </p>
                  <blockquote className="text-2xl font-bold text-emerald-700 italic text-center border-l-4 border-emerald-600 pl-8 my-8 bg-gradient-to-r from-emerald-50 to-teal-50 py-6 rounded-r-2xl">
                    "Your contribution will be a Sadaqah Jariyah, a reward that continues even after you."
                  </blockquote>
                </div>
              </CardContent>
            </Card>

            <Card className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-700 overflow-hidden relative bg-gradient-to-br from-white to-slate-50/80 hover:scale-105">
              <CardContent className="p-8">
                <h3 className="font-serif font-bold text-2xl mb-8 text-slate-800">Alternative Donation Methods</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-200/50">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-lg font-semibold text-slate-700">E-Transfer: ghousiamcc@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-6 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-4 border border-teal-200/50">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-lg font-semibold text-slate-700">Phone: 905-581-8185</span>
                  </div>
                  <div className="flex items-center gap-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-200/50">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-500 rounded-xl flex items-center justify-center">
                      <Globe className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-lg font-semibold text-slate-700">Online: www.ghousiamcc.com</span>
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
