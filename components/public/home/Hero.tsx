import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-sky-50 via-white to-blue-100">
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
        {/* Left Content */}
        <div>
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700">
            ✈️ Explore Incredible Destinations
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-gray-900 lg:text-6xl">
            Discover Your Next
            <span className="text-blue-600"> Dream Vacation</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Explore hand-picked travel packages, breathtaking destinations,
            and unforgettable experiences with TravelEase.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/packages"
              className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Explore Packages
            </Link>

            <Link
              href="/gallery"
              className="rounded-lg border border-gray-300 px-8 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
            >
              View Gallery
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <Image
            src="/images/hero-travel1.webp"
            alt="TravelEase Hero"
            width={700}
            height={700}
            priority
            className="rounded-3xl object-cover shadow-2xl"
          />

          {/* Floating Stats */}
          <div className="absolute -left-6 top-8 rounded-xl bg-white p-4 shadow-lg">
            <p className="text-2xl font-bold text-blue-600">500+</p>
            <p className="text-sm text-gray-600">Travel Packages</p>
          </div>

          <div className="absolute -right-6 bottom-8 rounded-xl bg-white p-4 shadow-lg">
            <p className="text-2xl font-bold text-blue-600">50+</p>
            <p className="text-sm text-gray-600">Destinations</p>
          </div>
        </div>
      </div>
    </section>
  );
}