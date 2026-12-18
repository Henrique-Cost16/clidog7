import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MapPin,
  Clock,
  Instagram,
  Star,
  Scissors,
  Stethoscope,
  ShoppingBag,
  Heart,
  ChevronRight,
} from "lucide-react";
import logo from "../assets/clidog-logo.png";

export const Route = createFileRoute("/")({
  component: Index,
});

// Real photography from Unsplash (free to use, hotlinked)
const heroImg =
  "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1600&q=80";
const vetImg =
  "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=80";
const groomingImg =
  "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=1200&q=80";

const reviews = [
  {
    name: "Keila Rocha",
    meta: "Guia local · 27 críticas",
    time: "há 3 meses",
    text: "O pet shopping é bom, e a melhor clínica veterinária da região. Anderson e Daniel são os melhores veterinários que já conheci — experientes, cobram preços justos. Não é à toa que os estudantes de veterinária ficam doidos para estagiar com eles, são feras demais.",
  },
  {
    name: "Jade Loreto",
    meta: "Guia local · 13 críticas",
    time: "há um ano",
    text: "Ótimo petshop, com excelente estrutura e cuidado excepcional com nossos animais! Levei meu gato quase sem vida à Clidog e, em um momento tão desesperador, fizeram de tudo por ele. Tati foi de grande ajuda nesse processo.",
  },
  {
    name: "Natália Fahel",
    meta: "3 críticas",
    time: "há 9 meses",
    text: "Confio minha Lulu de olhos fechados à Clidog. Tenho uma relação de muitos anos com o pet e sempre foram maravilhosos comigo e meus pets. Minha Melzinha frequentou a Clidog durante 13 anos até falecer e hoje minha Lulu já frequenta há 11 anos. Profissionais incríveis!",
  },
];

const services = [
  {
    icon: ShoppingBag,
    title: "Pet Shop",
    desc: "Rações, acessórios, brinquedos e tudo que o seu pet precisa em um só lugar.",
  },
  {
    icon: Stethoscope,
    title: "Clínica Veterinária",
    desc: "Consultas, vacinas e atendimento de urgência com profissionais experientes.",
  },
  {
    icon: Scissors,
    title: "Banho & Tosa",
    desc: "Equipe especializada com produtos de qualidade para o bem-estar do seu amigo.",
  },
  {
    icon: Heart,
    title: "Cuidado de Confiança",
    desc: "Mais de uma década cuidando das famílias e dos pets da Costa Azul.",
  },
];

function Stars({ value = 5 }: { value?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < value ? "fill-accent text-accent" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Clidog Pet Shop"
              className="h-10 w-auto md:h-12"
            />
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#servicos" className="hover:text-primary">Serviços</a>
            <a href="#sobre" className="hover:text-primary">Sobre</a>
            <a href="#avaliacoes" className="hover:text-primary">Avaliações</a>
            <a href="#contato" className="hover:text-primary">Contato</a>
          </nav>
          <a
            href="tel:+5571999560841"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">(71) 99956-0841</span>
            <span className="sm:hidden">Ligar</span>
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-secondary/60 via-background to-background" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Confirmado pelo Google · Costa Azul, Salvador
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Cuidado de verdade <br />
              <span className="text-primary">para quem é da família.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Pet shop completo e clínica veterinária de confiança no bairro Costa Azul.
              Banho, tosa, consultas e tudo o que o seu pet precisa — com a equipe que
              tutores recomendam há mais de uma década.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Stars />
                <span className="text-sm font-semibold">4,6</span>
                <span className="text-sm text-muted-foreground">· 92 avaliações</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+5571999560841"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:opacity-90"
              >
                <Phone className="h-4 w-4" /> Agendar pelo telefone
              </a>
              <a
                href="https://www.google.com/maps?q=Clidog+Costa+Azul+Salvador"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:bg-muted"
              >
                <MapPin className="h-4 w-4" /> Ver no mapa
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-accent/20 blur-2xl" />
            <img
              src={heroImg}
              alt="Cão e gato felizes"
              width={1600}
              height={1200}
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-accent">
                  <Heart className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold">+10 anos</div>
                  <div className="text-xs text-muted-foreground">cuidando da sua família</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="border-t border-border/60 bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Nossos serviços
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Tudo o que o seu pet precisa, num só lugar.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <img
              src={vetImg}
              alt="Atendimento veterinário"
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[3/4] w-full rounded-2xl object-cover shadow-md"
            />
            <img
              src={groomingImg}
              alt="Banho e tosa"
              loading="lazy"
              width={1200}
              height={900}
              className="mt-10 aspect-[3/4] w-full rounded-2xl object-cover shadow-md"
            />
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Sobre a Clidog
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Referência em Pet Shop na Costa Azul.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Há mais de uma década, a Clidog é o endereço de confiança de tutores
              de Salvador. Unimos um pet shop completo a uma clínica veterinária com
              estrutura excelente e profissionais reconhecidos por experiência,
              carinho e preços justos.
            </p>
            <ul className="mt-7 space-y-3 text-sm">
              {[
                "Equipe veterinária experiente e acolhedora",
                "Estrutura ampla e cuidado excepcional com cada animal",
                "Atendimento personalizado para tutores de longa data",
                "Localização tranquila no Condomínio Mater Lucis",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <ChevronRight className="mt-0.5 h-4 w-4 flex-none text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* AVALIAÇÕES */}
      <section id="avaliacoes" className="border-t border-border/60 bg-secondary/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Avaliações
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                O que dizem os tutores.
              </h2>
            </div>
            <div className="rounded-2xl border border-border bg-card px-6 py-4 text-center shadow-sm">
              <div className="text-4xl font-bold text-primary">4,6</div>
              <Stars />
              <div className="mt-1 text-xs text-muted-foreground">92 avaliações no Google</div>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <article
                key={r.name}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <Stars />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                  "{r.text}"
                </p>
                <div className="mt-6 border-t border-border pt-4">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {r.meta} · {r.time}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-10 rounded-3xl border border-border bg-card p-8 shadow-sm md:grid-cols-2 md:p-12">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Venha nos visitar
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                Estamos prontos para receber o seu pet.
              </h2>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Endereço</div>
                    <div className="text-muted-foreground">
                      R. Dr. João Mendes da Costa Filho, 241 — Costa Azul,
                      Salvador - BA, 41760-125
                      <br />
                      <span className="text-xs">Condomínio Mater Lucis</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Telefone</div>
                    <a
                      href="tel:+5571999560841"
                      className="text-muted-foreground hover:text-primary"
                    >
                      (71) 99956-0841
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Horário</div>
                    <div className="text-muted-foreground">
                      Seg – Sex · 08:00 às 18:00
                      <br />
                      Sábado · 08:00 às 14:00
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Instagram</div>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted-foreground hover:text-primary"
                    >
                      @clidog
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Clidog no Google Maps"
                src="https://www.google.com/maps?q=R.%20Dr.%20Jo%C3%A3o%20Mendes%20da%20Costa%20Filho%2C%20241%20Costa%20Azul%20Salvador&output=embed"
                className="h-full min-h-[360px] w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60 bg-muted/30 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Clidog" className="h-8 w-auto" />
            <span>· Pet Shop & Clínica Veterinária</span>
          </div>
          <div>© {new Date().getFullYear()} Clidog. Todos os direitos reservados.</div>
        </div>
      </footer>
    </div>
  );
}
