import {
  Sparkles,
  Leaf,
  Clock,
  BadgeCheck,
  Palette,
  HeartHandshake,
} from "lucide-react"

const reasons = [
  {
    icon: Sparkles,
    title: "Yuqori sifat",
    desc: "Har bir mahsulot qo'lda tekshiriladi va sifat nazoratidan o'tkaziladi.",
  },
  {
    icon: Leaf,
    title: "Ekologik materiallar",
    desc: "Tabiatga zarar bermaydigan, sertifikatlangan materiallardan foydalaniladi.",
  },
  {
    icon: Clock,
    title: "Tez yetkazib berish",
    desc: "O'rtacha 10 kun ichida buyurtmangiz eshigingizgacha yetkaziladi.",
  },
  {
    icon: BadgeCheck,
    title: "2 yil kafolat",
    desc: "Barcha mahsulotlarimizga rasmiy kafolat beriladi.",
  },
  {
    icon: Palette,
    title: "Individual dizayn",
    desc: "Sizning didingiz va intereringizga mos maxsus buyurtmalar.",
  },
  {
    icon: HeartHandshake,
    title: "Bepul maslahat",
    desc: "Mutaxassislarimiz sizga eng yaxshi tanlov qilishda yordam beradi.",
  },
]

export function WhyUsSection() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-4">
            Afzalliklar
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Nega aynan{" "}
            <span className="italic text-accent">Sof Mebel</span>?
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Biz shunchaki mebel sotmaymiz — biz uyingizga ruh bag&#39;ishlaymiz
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, i) => (
            <div
              key={item.title}
              className={`group relative rounded-2xl border border-border/60 bg-card p-8 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 hover:border-accent/30 ${
                i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                <item.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
