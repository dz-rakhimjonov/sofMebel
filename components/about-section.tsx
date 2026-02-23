import Image from "next/image"
import { Award, Gem, Users } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/about-interior.jpg"
                alt="Sof Mebel zamonaviy interier dizayni"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden lg:block rounded-2xl bg-primary p-8 shadow-2xl">
              <p className="font-serif text-4xl font-bold text-primary-foreground">12+</p>
              <p className="text-sm text-primary-foreground/70 mt-1">Yillik tajriba</p>
            </div>
            <div className="absolute -top-4 -left-4 h-24 w-24 rounded-2xl border-2 border-accent/30" />
          </div>

          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-4">
              Biz haqimizda
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              Har bir uy uchun{" "}
              <span className="italic text-accent">nafis</span> yechim
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Biz mijozlarimizga sifatli, zamonaviy va uzoq xizmat qiladigan mebellarni taklif
              qilamiz. Har bir mahsulotimiz yuqori sifat standartlariga javob beradi va sizning
              uyingizga nafosatli ko&#39;rinish bag&#39;ishlaydi.
            </p>

            <div className="mt-10 flex flex-col gap-6">
              {[
                {
                  icon: Gem,
                  title: "Premium sifat",
                  desc: "Faqat eng yaxshi materiallardan tayyorlangan mebellar",
                },
                {
                  icon: Award,
                  title: "Zamonaviy dizayn",
                  desc: "Dunyo trendlariga mos keladigan uslublar",
                },
                {
                  icon: Users,
                  title: "5000+ mijoz ishonchi",
                  desc: "Mamnun mijozlar jamiyati bilan faxrlanamiz",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-secondary flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
