import { notFound } from 'next/navigation';

type Movie = {
  title: string;
  overview: string;
  backdrop_path?: string | null;
  poster_path?: string | null;
  release_date?: string;
  vote_average?: number;
  runtime?: number;
  genres?: Array<{ id: number; name: string }>;
  spoken_languages?: Array<{ iso_639_1: string; name: string; english_name: string }>;
};

export default async function MovieDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movieRes = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_KEY}&language=en-US`
  );

  if (!movieRes.ok) return notFound();

  const movie: Movie = await movieRes.json();

  const videoRes = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${process.env.NEXT_PUBLIC_TMDB_KEY}&language=en-US`
  );
  const videoData = await videoRes.json();
  const trailer = videoData.results?.find(
    (vid: any) => vid.type === 'Trailer' && vid.site === 'YouTube'
  );

  const background = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : '/images/ImageBackground.jpg';
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null;
  const releaseDate = movie.release_date || '—';
  const rating = movie.vote_average?.toFixed(1) ?? '—';
  const genres = movie.genres?.map((genre) => genre.name).join(' • ') || '—';
  const runtime = movie.runtime ? `${movie.runtime} min` : '—';
  const language = movie.spoken_languages?.[0]?.english_name || '—';

  return (
    <main className="relative isolate overflow-hidden text-white">
      <div className="absolute inset-0">
        <img src={background} alt={`${movie.title} backdrop`} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_65%)]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-96px)] w-full max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-[0.55fr_1fr] md:px-8 lg:px-10">
        <div className="flex justify-center md:justify-start">
          <div className="w-full max-w-[280px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_35px_90px_-55px_rgba(0,0,0,0.9)] sm:max-w-[320px] md:max-w-[360px]">
            {poster ? (
              // eslint-disable-next-line @next/next/no-img-element -- tmdb image
              <img src={poster} alt={`${movie.title} poster`} className="h-full w-full object-cover" />
            ) : (
              <div className="flex aspect-[2/3] w-full items-center justify-center text-white/60">No poster</div>
            )}
          </div>
        </div>

        <article className="space-y-5">
          <header className="space-y-3">
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">{movie.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/75">
              <span>{releaseDate}</span>
              <span className="text-white/40">•</span>
              <span>TMDb {rating} / 10</span>
              <span className="text-white/40">•</span>
              <span>{runtime}</span>
              <span className="text-white/40">•</span>
              <span>{language}</span>
            </div>
            <p className="text-base leading-relaxed text-white/80">{movie.overview}</p>
          </header>

          <div className="text-sm text-white/70">{genres}</div>

          {trailer ? (
            <section className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">Official Trailer</p>
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-[0_28px_70px_-50px_rgba(0,0,0,0.85)]">
                <iframe
                  className="aspect-video w-full"
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title="Trailer"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>
          ) : (
            <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/70 backdrop-blur">
              Trailer not available yet.
            </section>
          )}
        </article>
      </div>
    </main>
  );
}
