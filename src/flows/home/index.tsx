import { Heart } from "lucide-react"
import { ImageCarousel } from "./components/image-carousel"
import { CAROUSEL_IMAGES, PARAGRAPHS } from "./constants"

export function Home() {
  return (
    <div className="min-h-svh px-4 py-12 sm:py-20">
      <article className="mx-auto max-w-2xl">
        <header className="animate-fade-up mb-12 text-center">
          <p className="font-script text-3xl text-primary sm:text-4xl">
            Para você
          </p>
          <h1 className="font-serif-display mt-2 text-5xl font-light tracking-tight text-foreground sm:text-6xl">
            Carta aberta
          </h1>
          <div className="ornament-divider mx-auto mt-6 max-w-xs">
            <Heart className="h-4 w-4 fill-primary stroke-primary" />
          </div>
          <p className="font-serif-display mt-6 text-lg text-muted-foreground italic sm:text-xl">
            Para a menina dos meus sonhos que eu perdi
          </p>
        </header>

        <div
          className="animate-fade-up mb-14"
          style={{ animationDelay: "0.2s" }}
        >
          <ImageCarousel images={CAROUSEL_IMAGES} />
        </div>

        <section
          className="letter-paper animate-fade-up rounded-2xl px-6 py-10 sm:px-12 sm:py-14"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="font-serif-display space-y-6 text-lg leading-relaxed text-foreground/90 sm:text-xl sm:leading-[1.85]">
            {PARAGRAPHS.map((p, i) => (
              <p key={i} className={i === 0 ? "drop-cap" : ""}>
                {p}
              </p>
            ))}
          </div>

          <div className="ornament-divider mx-auto my-10 max-w-xs">
            <Heart className="h-3 w-3 fill-primary stroke-primary" />
          </div>

          <blockquote className="text-center">
            <p className="font-serif-display text-xl leading-relaxed text-foreground italic sm:text-2xl">
              "Que eu não saberia acordar todo dia, olhar para o meu lado e não
              te sentir; não me aceitaria olhar no espelho sabendo que um dia te
              deixei partir."
            </p>
            <footer className="mt-6 flex">
              <p className="font-script text-3xl text-primary">Te amo</p>
              <p className="mt-1 text-xs tracking-[0.3em] text-muted-foreground uppercase">
                Henrique &amp; Juliano
              </p>
            </footer>
          </blockquote>
        </section>

        <footer className="mt-12 text-center">
          <Heart className="mx-auto h-5 w-5 fill-primary/40 stroke-primary/60" />
        </footer>
      </article>
    </div>
  )
}
