import Image from 'next/image';
import agencyImage from '../../public/agency.webp';

const Home = () => {
  return (
    <main className="min-h-screen bg-white px-6 py-16 flex flex-col justify-center space-y-24">

      {/* Hero Section with Image */}
      <section className="flex flex-col-reverse md:flex-row items-center gap-12 max-w-6xl mx-auto">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            We Build Brands <br />
            That Stand Out
          </h1>
          <p className="text-lg text-gray-600 mt-6">
            A creative digital agency helping businesses grow with custom web design, development, and branding.
          </p>
          <button className="mt-8 px-8 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>

        {/* Agency Image */}
        <div className="flex-1">
          <Image
            src={agencyImage}
            alt="Agency Team Working"
            className="rounded-lg shadow-lg"
            width={600}
            height={400}
            priority
          />
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          { icon: '💡', title: 'Creative Solutions', desc: 'Innovative strategies that bring ideas to life.' },
          { icon: '🛠️', title: 'Custom Development', desc: 'Fully tailored websites and apps for your business.' },
          { icon: '📈', title: 'Growth Focused', desc: 'We help scale your brand with results-driven design.' },
        ].map(({ icon, title, desc }, i) => (
          <div key={i} className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-md transition text-center">
            <div className="text-4xl mb-4">{icon}</div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-gray-600">{desc}</p>
          </div>
        ))}
      </section>

      {/* Client Quote */}
      <section className="bg-gray-100 rounded-xl p-10 max-w-4xl mx-auto text-center shadow">
        <blockquote className="text-xl italic text-gray-700">
          "Their design and development work elevated our brand and helped us reach new markets."
        </blockquote>
        <p className="mt-4 text-gray-500">— CEO, Happy Client</p>
      </section>

    </main>
  );
};

export default Home;
