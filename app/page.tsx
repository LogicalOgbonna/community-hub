import Link from "next/link";
import { 
  Megaphone, 
  MessageSquare, 
  ShoppingBag, 
  Briefcase, 
  AlertCircle,
  Users,
  TrendingUp,
  Shield
} from "lucide-react";

const services = [
  {
    name: "Information Hub",
    description: "Stay updated with community announcements, news, and important information",
    icon: Megaphone,
    href: "/announcements",
    color: "bg-blue-500",
    stats: "Latest Updates"
  },
  {
    name: "Communication",
    description: "Connect with community members through direct messaging and group chats",
    icon: MessageSquare,
    href: "/messages",
    color: "bg-green-500",
    stats: "Stay Connected"
  },
  {
    name: "Marketplace",
    description: "Buy and sell goods and services within your community",
    icon: ShoppingBag,
    href: "/marketplace",
    color: "bg-purple-500",
    stats: "Local Commerce"
  },
  {
    name: "Services Directory",
    description: "Find trusted service providers and professionals in your area",
    icon: Briefcase,
    href: "/services",
    color: "bg-orange-500",
    stats: "Find Providers"
  },
  {
    name: "Emergency Services",
    description: "Quick access to emergency contacts and rapid response coordination",
    icon: AlertCircle,
    href: "/emergency",
    color: "bg-red-500",
    stats: "Always Ready"
  },
];

const features = [
  {
    name: "Community Focused",
    description: "Built specifically for community needs and local engagement",
    icon: Users,
  },
  {
    name: "Easy to Use",
    description: "Simple, intuitive interface designed for everyone",
    icon: TrendingUp,
  },
  {
    name: "Safe & Secure",
    description: "Your data and privacy are our top priorities",
    icon: Shield,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Welcome to Okposi-Umuohara Community Platform
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Your all-in-one platform for community engagement, communication, and support
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/signin"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-blue-50 transition-colors"
              >
                Get Started
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-blue-700 transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to stay connected and engaged with your community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.name}
                href={service.href}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
              >
                <div className="p-8">
                  <div className={`${service.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center text-blue-600 font-medium">
                    <span className="mr-2">{service.stats}</span>
                    <span className="group-hover:translate-x-2 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600">
              Built with your community in mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.name} className="text-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.name}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of community members already using our platform
          </p>
          <Link
            href="/auth/signup"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-white hover:bg-gray-100 transition-colors"
          >
            Create Your Account
          </Link>
        </div>
      </div>
    </div>
  );
}
