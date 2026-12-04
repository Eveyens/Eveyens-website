import { Link } from 'react-router-dom';

type VideoTestimonialProps = {
  compact?: boolean;
  showReferencesLink?: boolean;
};

export function VideoTestimonial({
  compact = false,
  showReferencesLink = false,
}: VideoTestimonialProps) {
  return (
    <section
      aria-labelledby="video-testimonial-title"
      className="overflow-hidden rounded-2xl bg-[#fff5ef]"
    >
      <div className="grid items-center lg:grid-cols-[minmax(0,1fr)_minmax(18rem,28rem)]">
        <div className="px-6 py-9 sm:px-10 sm:py-12 lg:py-14">
          <p className="text-sm font-semibold text-[#d9572c]">Retour d&apos;expérience client</p>
          <h2
            id="video-testimonial-title"
            className="mt-3 max-w-2xl text-3xl font-bold leading-tight text-gray-900 md:text-4xl"
          >
            Faire évoluer durablement la manière dont un CODIR travaille ensemble
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-700 sm:text-lg">
            Retour d&apos;expérience d&apos;Amaury de Bonnaventure, Directeur EDF Hydro – Vallée de la Dordogne, à la suite de
            l&apos;accompagnement du CODIR du GEH Dordogne par EVEYENS.
          </p>
          {!compact && (
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-600">
              Découvrez, en deux minutes, ce qui a permis de faire évoluer durablement les modes de coopération du
              comité de direction.
            </p>
          )}
          {showReferencesLink && (
            <Link
              to="/references"
              className="mt-7 inline-flex rounded-lg bg-[#ff6a33] px-5 py-3 font-semibold text-white transition hover:bg-[#e85b2c] focus:outline-none focus:ring-2 focus:ring-[#ff6a33] focus:ring-offset-2"
            >
              Découvrir nos références
            </Link>
          )}
        </div>

        <figure className="bg-gray-950 p-3 sm:p-4">
          <video
            className="aspect-square w-full rounded-xl bg-black object-cover"
            controls
            playsInline
            preload="metadata"
            aria-describedby="video-testimonial-title"
          >
            <source src="/video/retour-experience-codir-geh.mp4" type="video/mp4" />
            Votre navigateur ne permet pas la lecture de cette vidéo.
          </video>
        </figure>
      </div>
    </section>
  );
}
