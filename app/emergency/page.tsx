"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Phone,
  Heart,
  Shield,
  Flame,
  Car,
  Cloud,
  HelpCircle,
  Loader2,
  FileText,
} from "lucide-react";

const emergencyTypes = [
  { type: "MEDICAL", label: "Medical Emergency", icon: Heart, color: "bg-red-500" },
  { type: "SECURITY", label: "Security Alert", icon: Shield, color: "bg-orange-500" },
  { type: "FIRE", label: "Fire Emergency", icon: Flame, color: "bg-red-600" },
  { type: "ACCIDENT", label: "Accident", icon: Car, color: "bg-yellow-500" },
  { type: "NATURAL_DISASTER", label: "Natural Disaster", icon: Cloud, color: "bg-blue-500" },
  { type: "OTHER", label: "Other Emergency", icon: HelpCircle, color: "bg-gray-500" },
];

const emergencyContacts = [
  {
    type: "HEALTHCARE",
    title: "Healthcare Services",
    contacts: [
      { name: "Community Health Center", phone: "+234-800-123-4567" },
      { name: "Ambulance Service", phone: "+234-800-123-4568" },
      { name: "24/7 Pharmacy", phone: "+234-800-123-4569" },
    ],
  },
  {
    type: "SECURITY",
    title: "Security Services",
    contacts: [
      { name: "Local Police Station", phone: "+234-800-123-4570" },
      { name: "Community Security", phone: "+234-800-123-4571" },
      { name: "Fire Service", phone: "+234-800-123-4572" },
    ],
  },
  {
    type: "COMMUNITY_LEADER",
    title: "Community Leadership",
    contacts: [
      { name: "Community Chairman", phone: "+234-800-123-4573" },
      { name: "Youth Leader", phone: "+234-800-123-4574" },
    ],
  },
];

export default function EmergencyPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [showAlert, setShowAlert] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [activeEmergencies, setActiveEmergencies] = useState<any[]>([]);
  const [isLoadingEmergencies, setIsLoadingEmergencies] = useState(true);

  useEffect(() => {
    fetchActiveEmergencies();
    // Poll for updates every 10 seconds
    const interval = setInterval(fetchActiveEmergencies, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchActiveEmergencies = async () => {
    try {
      const response = await fetch("/api/emergency/alerts?status=ACTIVE&limit=10");
      if (response.ok) {
        const data = await response.json();
        setActiveEmergencies(data);
      }
    } catch (error) {
      console.error("Error fetching emergencies:", error);
    } finally {
      setIsLoadingEmergencies(false);
    }
  };

  const handleEmergencyAlert = async () => {
    // Prompt to sign in if not authenticated
    if (!session) {
      setShowAuthPrompt(true);
      return;
    }

    if (!selectedType || !description) {
      alert("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/emergency/alerts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: selectedType,
          description,
          location,
        }),
      });

      if (response.ok) {
        alert("Emergency alert sent successfully!");
        setShowAlert(false);
        setSelectedType("");
        setDescription("");
        setLocation("");
        fetchActiveEmergencies(); // Refresh the list
      } else {
        alert("Failed to send emergency alert");
      }
    } catch (error) {
      console.error("Error sending alert:", error);
      alert("An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Emergency Services</h1>
        <p className="text-gray-600">Quick access to emergency help and information</p>
        {!session && (
          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              ℹ️ You can view all emergency contacts without signing in. 
              To send emergency alerts, please{" "}
              <button
                onClick={() => router.push("/auth/signin")}
                className="font-medium underline hover:text-blue-900"
              >
                sign in
              </button>
              {" "}or{" "}
              <button
                onClick={() => router.push("/auth/signup")}
                className="font-medium underline hover:text-blue-900"
              >
                create an account
              </button>
              .
            </p>
          </div>
        )}
      </div>

      {/* Emergency Alert Button */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl shadow-2xl p-8 mb-8">
        <div className="text-center">
          <AlertCircle className="w-20 h-20 text-white mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Emergency Alert</h2>
          <p className="text-red-100 mb-6">
            Press the button below to send an emergency alert to responders
          </p>
          <button
            onClick={() => setShowAlert(true)}
            className="px-8 py-4 bg-white text-red-600 rounded-lg font-bold text-lg hover:bg-red-50 transition-colors shadow-lg"
          >
            SEND EMERGENCY ALERT
          </button>
        </div>
      </div>

      {/* Auth Prompt Modal */}
      {showAuthPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="text-center">
              <AlertCircle className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Sign In Required
              </h3>
              <p className="text-gray-600 mb-6">
                To send emergency alerts, please sign in to your account or create a new one.
                This helps us track and respond to emergencies effectively.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => router.push("/auth/signin")}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700"
                >
                  Sign In
                </button>
                <button
                  onClick={() => router.push("/auth/signup")}
                  className="flex-1 py-3 border border-blue-600 text-blue-600 rounded-lg font-bold hover:bg-blue-50"
                >
                  Sign Up
                </button>
              </div>
              <button
                onClick={() => setShowAuthPrompt(false)}
                className="mt-4 text-gray-500 hover:text-gray-700 text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Alert Modal */}
      {showAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Send Emergency Alert
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Emergency Type *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {emergencyTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.type}
                        onClick={() => setSelectedType(type.type)}
                        className={`p-3 rounded-lg border-2 transition-colors ${
                          selectedType === type.type
                            ? "border-red-600 bg-red-50"
                            : "border-gray-300 hover:border-gray-400"
                        }`}
                      >
                        <Icon className="w-6 h-6 mx-auto mb-1" />
                        <span className="text-xs font-medium">{type.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Describe the emergency..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Your location"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleEmergencyAlert}
                disabled={isSubmitting}
                className="flex-1 py-3 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Alert"}
              </button>
              <button
                onClick={() => setShowAlert(false)}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Emergency Alerts */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
          <AlertCircle className="w-6 h-6 mr-2 text-red-600" />
          Active Emergency Alerts
        </h2>
        {isLoadingEmergencies ? (
          <div className="flex justify-center items-center py-12 bg-white rounded-lg shadow">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : activeEmergencies.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <AlertCircle className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500 text-lg">No active emergencies</p>
            <p className="text-gray-400 mt-2">This is a good sign! Stay safe.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {activeEmergencies.map((emergency) => {
              const emergencyType = emergencyTypes.find((t) => t.type === emergency.type);
              const Icon = emergencyType?.icon || HelpCircle;
              const colorClass = emergencyType?.color || "bg-gray-500";

              return (
                <div
                  key={emergency.id}
                  className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className={`${colorClass} p-3 rounded-lg mr-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">
                          {emergencyType?.label || emergency.type}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Reported by: {emergency.reporter?.name || "Anonymous"}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(emergency.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`px-3 py-1 text-xs font-bold rounded ${
                          emergency.severity === "HIGH"
                            ? "bg-red-100 text-red-800"
                            : emergency.severity === "MEDIUM"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {emergency.severity} PRIORITY
                      </span>
                      <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">
                        {emergency.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3">{emergency.description}</p>
                  {emergency.location && (
                    <div className="flex items-center text-sm text-gray-600 bg-gray-50 p-2 rounded">
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <span className="font-medium">Location:</span>
                      <span className="ml-1">{emergency.location}</span>
                    </div>
                  )}
                  {emergency.reporter?.phone && session && (
                    <div className="mt-3 pt-3 border-t">
                      <a
                        href={`tel:${emergency.reporter.phone}`}
                        className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                      >
                        <Phone className="w-4 h-4 mr-1" />
                        Contact Reporter
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Emergency Contacts */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Emergency Contacts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {emergencyContacts.map((section) => (
            <div key={section.type} className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">
                {section.title}
              </h3>
              <div className="space-y-3">
                {section.contacts.map((contact, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-3">
                    <p className="font-medium text-gray-900">{contact.name}</p>
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-blue-600 hover:text-blue-700 flex items-center text-sm"
                    >
                      <Phone className="w-4 h-4 mr-1" />
                      {contact.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* First Aid Information */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-4">
          <FileText className="w-6 h-6 text-blue-600 mr-2" />
          <h2 className="text-2xl font-bold text-gray-900">First Aid Guides</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "CPR Instructions",
            "Choking Response",
            "Burn Treatment",
            "Snake Bite Protocol",
            "Emergency Childbirth",
            "Poisoning Response",
          ].map((guide) => (
            <button
              key={guide}
              className="p-4 border border-gray-300 rounded-lg text-left hover:bg-blue-50 hover:border-blue-300 transition-colors"
            >
              <span className="font-medium text-gray-900">{guide}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

