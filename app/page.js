import Image from "next/image";


export default function Home() {
  return (
     <main className="min-h-screen bg-gradient-to-b from-white to-blue-50 text-gray-800">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to <span className="text-blue-600">PieChat</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          A fast, modern, and secure chat app built for real-time conversations.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-10 text-left">
            <div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Messaging</h3>
              <p className="text-gray-600">
                Chat instantly with no lag, powered by WebSockets and modern infrastructure.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Private & Secure</h3>
              <p className="text-gray-600">
                End-to-end encryption ensures your messages stay confidential and safe.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Cross-Platform</h3>
              <p className="text-gray-600">
                Available on web, mobile, and desktop so you’re always connected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <div className="bg-white p-6 rounded-lg shadow text-left">
              <h3 className="text-xl font-bold mb-2">Free</h3>
              <p className="text-gray-600 mb-4">Great for personal use</p>
              <p className="text-3xl font-bold mb-4">$0</p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>✔ 1:1 Chats</li>
                <li>✔ Basic file sharing</li>
                <li>✔ Unlimited messages</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                Choose Plan
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-blue-600 text-left">
              <h3 className="text-xl font-bold mb-2 text-blue-600">Pro</h3>
              <p className="text-gray-600 mb-4">Perfect for teams</p>
              <p className="text-3xl font-bold mb-4">$9<span className="text-base">/mo</span></p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>✔ All Free features</li>
                <li>✔ Group chats</li>
                <li>✔ Voice messages</li>
                <li>✔ Priority support</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                Choose Plan
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white p-6 rounded-lg shadow text-left">
              <h3 className="text-xl font-bold mb-2">Enterprise</h3>
              <p className="text-gray-600 mb-4">For large organizations</p>
              <p className="text-3xl font-bold mb-4">Custom</p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>✔ Everything in Pro</li>
                <li>✔ Custom integrations</li>
                <li>✔ Admin dashboard</li>
                <li>✔ 24/7 support</li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-6 border-t text-center text-sm text-gray-500">
        © {new Date().getFullYear()} PieChat. All rights reserved.
      </footer>
    </main>
  );
}

export const metadata = {
  title: "Home PieChat",
  description: "Piechat helps to ",
};