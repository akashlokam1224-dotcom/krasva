import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { CASE_STUDIES, type CaseStudy, type Shot } from "../data/work";

const H2 = "font-serif font-light text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1] text-[#F4F2ED]";
const BODY = "text-[16px] leading-[1.72] text-[#C8C5BE] text-pretty";

function Figure({ shot, eager = false }: { shot: Shot; eager?: boolean }) {
  return (
    <figure>
      <img
        src={shot.src}
        alt={shot.alt}
        width={1600}
        height={1000}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="w-full h-auto rounded-2xl border border-white/[0.1]"
      />
      <figcaption className="mt-3 text-[13.5px] text-[#9A9893]">{shot.caption}</figcaption>
    </figure>
  );
}

export function WorkPage({ study }: { study: CaseStudy }) {
  const at = CASE_STUDIES.indexOf(study);
  const next = CASE_STUDIES[(at + 1) % CASE_STUDIES.length];
  const compared = study.numbers.some((n) => n.before);

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F2ED]">
      <Header />
      <main id="main" className="mx-auto max-w-[1220px] px-5 sm:px-8 pt-32 sm:pt-36 pb-24">
        <a
          href="/#work"
          className="inline-flex items-center gap-2 py-1 text-[13.5px] text-[#C8C5BE] hover:text-[#D8C39E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All work
        </a>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] text-[#9A9893]">
              Concept build · {study.kind} · {study.city}
            </p>
            <h1 className="mt-3 font-serif font-light text-[clamp(2.7rem,6vw,4.8rem)] leading-[1] tracking-[-0.015em]">
              {study.title}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className={BODY}>{study.summary}</p>
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D8C39E] px-6 py-3 text-[14px] font-medium text-[#07080A] hover:bg-[#E7D8BC] transition-colors"
            >
              Open the live site
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-12">
          <Figure shot={study.cover} eager />
        </div>

        <section className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-6" aria-labelledby="brief">
          <h2 id="brief" className={`${H2} lg:col-span-4`}>
            The problem
          </h2>
          <div className="lg:col-span-8 max-w-[62ch]">
            <p className={BODY}>{study.brief}</p>
            <p className="mt-4 text-[14px] leading-[1.65] text-[#9A9893]">
              {study.title} is an invented business. We set the brief ourselves, so there is no client and
              there are no sales results to report.
            </p>
          </div>
        </section>

        <section className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-6" aria-labelledby="built">
          <h2 id="built" className={`${H2} lg:col-span-4`}>
            What we built
          </h2>
          <dl className="lg:col-span-8">
            {study.built.map((item) => (
              <div key={item.heading} className="border-t border-white/[0.09] py-5 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="text-[16px] font-medium">{item.heading}</dt>
                <dd className={`${BODY} mt-1 sm:mt-0`}>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-14 space-y-14">
          {study.shots.map((s) => (
            <Figure key={s.src} shot={s} />
          ))}
        </div>

        <section
          className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-12 items-center"
          aria-labelledby="decision"
        >
          <figure className="lg:col-span-4 mx-auto w-full max-w-[280px]">
            <img
              src={study.phone.src}
              alt={study.phone.alt}
              width={700}
              height={1515}
              loading="lazy"
              className="w-full h-auto rounded-[28px] border border-white/[0.16]"
            />
            <figcaption className="mt-3 text-center text-[13.5px] text-[#9A9893]">{study.phone.caption}</figcaption>
          </figure>
          <div className="lg:col-span-8 max-w-[62ch]">
            <p className="text-[13px] text-[#D8C39E]">The decision that mattered</p>
            <h2 id="decision" className={`${H2} mt-2`}>
              {study.decision.heading}
            </h2>
            <p className={`${BODY} mt-4`}>{study.decision.body}</p>

            <table className="mt-8 w-full text-left text-[15px]">
              <caption className="sr-only">{compared ? "Measured before and after" : "Measured"}</caption>
              <thead>
                <tr className="text-[13px] text-[#9A9893]">
                  <th scope="col" className="pb-2 font-normal">
                    Measured
                  </th>
                  {compared && (
                  <th scope="col" className="pb-2 pl-4 font-normal">
                    Before
                  </th>
                  )}
                  <th scope="col" className="pb-2 pl-4 font-normal">
                    {compared ? "After" : "Now"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {study.numbers.map((n) => (
                  <tr key={n.label} className="border-t border-white/[0.09]">
                    <th scope="row" className="py-3 font-normal text-[#C8C5BE]">
                      {n.label}
                    </th>
                    {compared && <td className="py-3 pl-4 tabular-nums whitespace-nowrap text-[#9A9893]">{n.before}</td>}
                    <td className="py-3 pl-4 tabular-nums whitespace-nowrap text-[#D8C39E]">{n.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-[13px] text-[#9A9893]">
              Measured on the live site in our own browser, one run each, in December 2026.
            </p>
          </div>
        </section>

        <section className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-6" aria-labelledby="next-step">
          <h2 id="next-step" className={`${H2} lg:col-span-4`}>
            For a real client
          </h2>
          <div className="lg:col-span-8 max-w-[62ch]">
            <p className={BODY}>{study.next}</p>
            <p className="mt-5 text-[14px] leading-[1.65] text-[#9A9893]">
              Designed and built by Akash Lokam with the help of AI tools. Made with {study.tools.join(", ")}.
            </p>
            <a
              href={`/?like=${study.slug}#contact`}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/[0.16] px-6 py-3 text-[14px] font-medium hover:border-[#D8C39E]/60 transition-colors"
            >
              Ask us for something like this
              <ArrowRight className="h-4 w-4 text-[#D8C39E]" aria-hidden="true" />
            </a>
          </div>
        </section>

        <a
          href={`/work/${next.slug}`}
          className="group mt-24 flex flex-wrap items-end justify-between gap-6 border-t border-white/[0.1] pt-10"
        >
          <span>
            <span className="block text-[13px] text-[#9A9893]">Next</span>
            <span className="mt-1 block font-serif font-light text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.05] group-hover:text-[#D8C39E] transition-colors">
              {next.title}
            </span>
          </span>
          <ArrowRight className="mb-2 h-7 w-7 text-[#D8C39E] transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </main>
      <Footer />
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F2ED]">
      <Header />
      <main id="main" className="mx-auto max-w-[1220px] px-5 sm:px-8 pt-48 pb-40">
        <h1 className="font-serif font-light text-[clamp(2.7rem,6vw,4.8rem)] leading-[1]">
          That page is not here.
        </h1>
        <p className={`${BODY} mt-5`}>The link may be old or mistyped.</p>
        <a
          href="/"
          className="mt-8 inline-flex rounded-full bg-[#D8C39E] px-6 py-3 text-[14px] font-medium text-[#07080A] hover:bg-[#E7D8BC] transition-colors"
        >
          Go to the home page
        </a>
      </main>
      <Footer />
    </div>
  );
}
