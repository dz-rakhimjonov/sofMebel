import { Phone, MessageCircle, Clock } from "lucide-react"

export function ConsultationSection() {
  return (
    <section id="consultation" className="py-24 lg:py-32 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative rounded-3xl overflow-hidden bg-primary p-10 sm:p-16 lg:p-20">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent/5 translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-4">
                Bepul maslahat
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight text-balance">
                Uyingiz uchun eng yaxshi{" "}
                <span className="italic text-accent">mebelni</span> tanlang
              </h2>
              <p className="mt-6 text-primary-foreground/60 text-lg leading-relaxed">
                Mutaxassislarimiz sizga uyingizga mos mebel tanlashda bepul maslahat beradi.
                Qo&#39;ng&#39;iroq qiling yoki formani to&#39;ldiring.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+998901234567"
                  className="flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  +998 90 123 45 67
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/20 px-6 py-4 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/5 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Telegram orqali
                </a>
              </div>
            </div>

            <div className="bg-background/10 backdrop-blur-sm rounded-2xl border border-primary-foreground/10 p-8">
              <h3 className="font-serif text-xl font-semibold text-primary-foreground mb-6">
                Maslahat so&#39;rash
              </h3>
              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Ismingiz"
                  className="rounded-xl bg-background/90 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground border-0 outline-none focus:ring-2 focus:ring-accent/50"
                />
                <input
                  type="tel"
                  placeholder="Telefon raqamingiz"
                  className="rounded-xl bg-background/90 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground border-0 outline-none focus:ring-2 focus:ring-accent/50"
                />
                <textarea
                  placeholder="Xabaringiz (ixtiyoriy)"
                  rows={3}
                  className="rounded-xl bg-background/90 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground border-0 outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition-colors"
                >
                  Yuborish
                </button>
              </form>
              <div className="flex items-center gap-2 mt-4 text-primary-foreground/40">
                <Clock className="h-3.5 w-3.5" />
                <span className="text-xs">Odatda 30 daqiqa ichida javob beramiz</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
