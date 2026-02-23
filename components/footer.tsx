import { Phone, MapPin, Clock, Send } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-primary-foreground/10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-9 w-9 rounded-lg bg-accent flex items-center justify-center">
                <span className="font-serif text-accent-foreground font-bold">S</span>
              </div>
              <span className="font-serif text-lg font-semibold text-primary-foreground">
                Sof Mebel
              </span>
            </div>
            <p className="text-sm text-primary-foreground/50 leading-relaxed">
              Zamonaviy va sifatli mebellar bilan uyingizga yangi hayot bag&#39;ishlang.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-primary-foreground mb-4 text-sm">Sahifalar</h4>
            <div className="flex flex-col gap-3">
              {["Bosh sahifa", "Biz haqimizda", "Kolleksiyalar", "Showroom"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-primary-foreground mb-4 text-sm">Kategoriyalar</h4>
            <div className="flex flex-col gap-3">
              {["Divanlar", "Stollar", "Kreslo va stullar", "Yotoq xona", "Javonlar"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-primary-foreground mb-4 text-sm">Aloqa</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/50">+998 90 123 45 67</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/50">
                  Toshkent, Chilonzor tumani, Bunyodkor ko&#39;chasi 15
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/50">
                  Har kuni 09:00 — 20:00
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Send className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/50">info@sofmebel.uz</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs text-primary-foreground/30">
            &copy; 2026 Sof Mebel. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-6">
            {["Instagram", "Telegram", "Facebook"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-primary-foreground/30 hover:text-primary-foreground/60 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
