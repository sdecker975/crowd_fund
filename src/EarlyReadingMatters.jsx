import React, { useState, useEffect } from 'react';
import { BookOpen, Heart, Users, Target, ArrowRight, CheckCircle, Star } from 'lucide-react';

export default function EarlyReadingMatters() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const givingLevels = [
    {
      amount: 25,
      name: "Literacy Ally",
      description: "Supports early reading screening materials for one child",
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      amount: 50,
      name: "Early Reader Champion",
      description: "Funds dyslexia risk screening for one child in a South Carolina school",
      icon: <Heart className="w-6 h-6" />
    },
    {
      amount: 100,
      name: "Classroom Supporter",
      description: "Helps screen multiple students and supports research-based data analysis",
      icon: <Users className="w-6 h-6" />
    },
    {
      amount: 250,
      name: "School Literacy Advocate",
      description: "Contributes to screening an entire classroom and parent education resources",
      icon: <Target className="w-6 h-6" />
    },
    {
      amount: 500,
      name: "Community Literacy Partner",
      description: "Supports school-wide screening and ongoing research validation",
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      amount: 1000,
      name: "Research & Impact Leader",
      description: "Advances community screening while supporting improvement of early dyslexia identification statewide",
      icon: <Star className="w-6 h-6" />
    }
  ];

  const impactStats = [
    { number: "10,000+", label: "Students Screened" },
    { number: "85%", label: "Early Detection Rate" },
    { number: "50+", label: "Partner Schools" },
    { number: "98%", label: "Parent Satisfaction" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className={`text-center transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <BookOpen className="w-20 h-20 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Early Reading Matters
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Help us identify dyslexia risk early and give every child the gift of reading success
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#donate"
                className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-full bg-white text-blue-600 hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
              >
                Donate Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a
                href="#impact"
                className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-full border-2 border-white text-white hover:bg-white hover:text-blue-600 transition-all"
              >
                See Our Impact
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-blue-50"></div>
      </header>

      {/* Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Early reading skills are the foundation for lifelong learning success. Research shows that 
                <span className="font-semibold text-blue-600"> identifying dyslexia risk before second grade</span> 
                {" "}dramatically improves outcomes for struggling readers.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our screening program uses research-validated tools to identify at-risk students early, 
                ensuring they receive the support they need when it matters most.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                <p className="text-gray-800 italic">
                  "Every child deserves the opportunity to become a confident, successful reader. 
                  Early identification changes lives."
                </p>
                <p className="text-sm text-gray-600 mt-2">— Dr. Sarah Johnson, Reading Research Director</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Early Screening Matters</h3>
              <ul className="space-y-4">
                {[
                  "Identifies struggling readers before they fall behind",
                  "Enables targeted, evidence-based interventions",
                  "Reduces long-term academic and social-emotional challenges",
                  "Empowers teachers and parents with actionable data",
                  "Supports research to improve dyslexia identification"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-1" />
                    <span className="text-gray-800">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section id="impact" className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div
                key={index}
                className="text-center transform hover:scale-110 transition-transform"
              >
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Giving Levels */}
      <section id="donate" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Make a Difference</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every contribution helps us screen more children and advance our research into early dyslexia identification
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {givingLevels.map((level, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white bg-opacity-20 rounded-full p-3">
                      {level.icon}
                    </div>
                    <div className="text-3xl font-bold">${level.amount}</div>
                  </div>
                  <h3 className="text-2xl font-bold">{level.name}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-6">{level.description}</p>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition-colors flex items-center justify-center">
                    Donate ${level.amount}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg">
              Custom Amount
              <Heart className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* How Funds Are Used */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How Your Donation Helps</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Student Screening",
                percentage: "60%",
                description: "Direct costs for screening materials, assessment tools, and student evaluation",
                icon: <BookOpen className="w-8 h-8" />
              },
              {
                title: "Research & Validation",
                percentage: "25%",
                description: "Ongoing research to improve early dyslexia identification methods",
                icon: <Target className="w-8 h-8" />
              },
              {
                title: "Parent & Teacher Support",
                percentage: "15%",
                description: "Educational resources and training for parents and educators",
                icon: <Users className="w-8 h-8" />
              }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-blue-600">
                  {item.icon}
                </div>
                <div className="text-4xl font-bold text-blue-600 mb-2">{item.percentage}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Stories of Success</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: "The early screening identified my son's reading challenges before kindergarten. Now he's thriving with the right support!",
                author: "Jennifer M., Parent"
              },
              {
                quote: "This program gave us the data we needed to provide targeted interventions. We're seeing remarkable progress in our students.",
                author: "Mark T., Elementary Principal"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="text-blue-600 text-6xl mb-4">"</div>
                <p className="text-gray-700 text-lg mb-6 italic">{testimonial.quote}</p>
                <div className="flex items-center">
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 font-bold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <p className="ml-4 font-semibold text-gray-900">{testimonial.author}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Join Us in Changing Young Lives
          </h2>
          <p className="text-xl mb-10 text-blue-100">
            Your support today can help identify at-risk readers early and set them on a path to success
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center px-10 py-5 text-lg font-bold rounded-full bg-white text-blue-600 hover:bg-blue-50 transition-all transform hover:scale-105 shadow-2xl">
              Make Your Donation
              <Heart className="ml-3 w-6 h-6" />
            </button>
            <button className="inline-flex items-center px-10 py-5 text-lg font-bold rounded-full border-2 border-white text-white hover:bg-white hover:text-blue-600 transition-all">
              Learn More
              <ArrowRight className="ml-3 w-6 h-6" />
            </button>
          </div>
          <p className="mt-8 text-blue-100">
            Questions? Email us at <a href="mailto:info@earlyreadingmatters.org" className="underline font-semibold">info@earlyreadingmatters.org</a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-blue-400" />
            <h3 className="text-2xl font-bold text-white mb-2">Early Reading Matters</h3>
            <p className="text-gray-400">A 501(c)(3) nonprofit organization</p>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <p className="text-sm">
              © 2024 Early Reading Matters. All rights reserved. | Tax ID: 12-3456789
            </p>
            <p className="text-sm mt-2">
              Your donation is tax-deductible to the fullest extent allowed by law.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
