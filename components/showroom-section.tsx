import Image from "next/image"
import { MapPin } from "lucide-react"

const showrooms = [
  {
    image: "/images/showroom-1.jpg",
    title: "Yashash xonasi",
    location: "Toshkent, Chilonzor tumani",
  },
  {
    image: "/images/showroom-2.jpg",
    title: "Oshxona va ovqatlanish",
    location: "Toshkent, Mirzo Ulug'bek tumani",
  },
  {
    image: "/images/showroom-3.jpg",
    title: "Ish xonasi",
    location: "Toshkent, Yunusobod tumani",
  },
]

export function ShowroomSection() {
  return (
    <section id="showroom" className="py-24 lg:py-32 bg-primary">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-4">
            Showroom
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground text-balance">
            Bizning showroomlarimiz
          </h2>
          <p className="mt-4 text-primary-foreground/60 text-lg">
            Mebellarimizni yaqindan ko&#39;ring, teging va his qiling
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {showrooms.map((item, i) => (
            <div
              key={item.title}
              className={`group relative rounded-2xl overflow-hidden ${
                i === 0 ? "md:row-span-2 aspect-[3/4] md:aspect-auto" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-serif text-xl font-semibold text-primary-foreground mb-1">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 text-primary-foreground/60">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="text-sm">{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
