import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { BookOpen, Users, Clock, Calendar, Star, Award, CheckCircle, Zap } from "lucide-react"

const courses = [
  {
    title: "Hadith Story Circle",
    description: "WHERE STORIES MEET SUNNAH - A Unique Learning Experience for Young Hearts & Curious Minds!",
    ageGroup: "Ages 7-13",
    schedule: "Every Saturday & Sunday from 4pm - 5pm",
    features: ["Story Time with a Purpose", "Interactive Quiz Engagement", "Mini Challenge & Take Home Quiz"],
    startDate: "August 16, 2025",
    price: "FREE",
    icon: BookOpen,
    image: "/images/quran-study-group.png",
    popular: true,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Tajweed ul Quran",
    description: "Learn to recite the Qur'an with proper Tajweed from the comfort of your home!",
    ageGroup: "10-15 & 16+ Groups",
    schedule: "Every Saturday & Sunday",
    features: ["Led by Qualified Scholars/Muftis", "First Come First Served", "Limited Seats Available"],
    startDate: "October 11, 2025",
    price: "FREE",
    icon: Users,
    image: "/images/arabic-calligraphy.png",
    popular: false,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Islamic Studies",
    description: "Comprehensive Islamic education covering Quran, Hadith, and Islamic jurisprudence",
    ageGroup: "All Ages",
    schedule: "Weekends",
    features: ["Qualified Instructors", "Interactive Learning", "Certificate Program"],
    startDate: "Coming Soon",
    price: "Contact for Details",
    icon: Clock,
    image: "/images/community-gathering.png",
    popular: false,
    gradient: "from-purple-500 to-pink-600",
  },
]

export function CoursesSection() {
  return (
    <section
      id="courses"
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
            <span className="text-emerald-700 font-bold text-lg">Our Educational Programs</span>
          </div>
          <h2 className="font-serif font-bold text-6xl md:text-7xl mb-10 text-slate-800">
            Our{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
              Courses
            </span>
          </h2>
          <div className="max-w-5xl mx-auto backdrop-blur-sm bg-white/60 rounded-3xl p-8 border border-emerald-200/50 shadow-xl">
            <p className="text-3xl font-bold text-emerald-800 mb-6">COURSES REGISTRATION IS NOW OPEN</p>
            <p className="text-xl text-slate-700 leading-relaxed">
              For Registration email us at:{" "}
              <a
                href="mailto:ghousiamcc@gmail.com"
                className="text-emerald-600 hover:text-emerald-700 transition-colors font-bold underline decoration-emerald-600/30 hover:decoration-emerald-600/60 text-2xl"
              >
                ghousiamcc@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {courses.map((course, index) => {
            const IconComponent = course.icon
            return (
              <Card
                key={index}
                className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-700 overflow-hidden relative bg-gradient-to-br from-white to-slate-50/80 hover:scale-110 hover:-translate-y-4"
                style={{ animationDelay: `${index * 300}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent`}></div>
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-30 group-hover:opacity-50 transition-opacity duration-700`}
                  ></div>

                  {course.popular && (
                    <div className="absolute top-6 right-6 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl animate-pulse border border-white/30">
                      <Star className="w-4 h-4 inline mr-2" />
                      Most Popular
                    </div>
                  )}

                  <div className="absolute bottom-6 left-6">
                    <div
                      className={`w-18 h-18 bg-gradient-to-br ${course.gradient} rounded-3xl flex items-center justify-center shadow-2xl border-3 border-white/30 group-hover:scale-110 transition-transform duration-500`}
                    >
                      <IconComponent className="w-9 h-9 text-white" />
                    </div>
                  </div>

                  <div className="absolute top-6 left-6 bg-black/40 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                    <span className="text-white text-lg font-bold">{course.price}</span>
                  </div>
                </div>

                <CardHeader className="text-center pb-6 pt-8">
                  <CardTitle className="font-serif text-3xl text-balance mb-4 text-slate-800">{course.title}</CardTitle>
                  <CardDescription className="text-pretty text-lg leading-relaxed text-slate-600">
                    {course.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-8 px-8 pb-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-bold text-slate-700 text-lg">{course.ageGroup}</span>
                    </div>
                    <div className="flex items-center gap-4 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-4 border border-teal-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Clock className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-bold text-slate-700 text-lg">{course.schedule}</span>
                    </div>
                    <div className="flex items-center gap-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Calendar className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-bold text-slate-700 text-lg">Starts: {course.startDate}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-xl flex items-center gap-3 text-slate-800">
                      <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      Course Features:
                    </h4>
                    <ul className="space-y-3">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-4">
                          <div className="w-6 h-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-base font-semibold text-slate-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-8">
                      <span
                        className={`text-4xl font-bold bg-gradient-to-r ${course.gradient} bg-clip-text text-transparent`}
                      >
                        {course.price}
                      </span>
                      {course.popular && (
                        <div className="bg-gradient-to-r from-amber-400/20 to-orange-500/20 text-amber-700 px-4 py-2 rounded-full text-sm font-bold border border-amber-400/30">
                          LIMITED SEATS
                        </div>
                      )}
                    </div>
                    <Button
                      className={`w-full bg-gradient-to-r ${course.gradient} hover:opacity-90 text-white font-bold py-8 text-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 border border-white/20`}
                      size="lg"
                    >
                      Register Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
