"use client";
import Link from "next/link";

const destinations = [
  {
    name: "Paris, France",
    img: "https://picsum.photos/id/1015/600/400",
    desc: "The city of love and lights with iconic Eiffel Tower.",
  },
  {
    name: "Bali, Indonesia",
    img: "https://picsum.photos/id/1016/600/400",
    desc: "Tropical paradise with beaches, temples, and adventure.",
  },
  {
    name: "New York, USA",
    img: "https://picsum.photos/id/1019/600/400",
    desc: "The city that never sleeps – skyscrapers & culture.",
  },
];

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-10">
        ✈️ Explore Destinations
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {destinations.map((place, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img src={place.img} alt={place.name} className="w-full h-56 object-cover" />
            <div className="p-4">
              <h3 className="text-2xl font-semibold text-indigo-600">
                {place.name}
              </h3>
              <p className="text-gray-600 mt-2">{place.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <Link
          href="/"
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-2xl shadow-md hover:bg-indigo-700 transition"
        >
          ⬅️ Back to Home
        </Link>
      </div>
    </main>
  );
}
