import { Suspense } from "react";
import { JikanService } from "@/services/jikan";
import { HeroBanner } from "@/components/ui/HeroBanner";
import { AnimeRow } from "@/components/ui/AnimeRow";
import { AnimeCard } from "@/components/ui/AnimeCard";
import { HeroSkeleton, AnimeRowSkeleton } from "@/components/ui/Skeleton";
import type { AnimeCard as AnimeCardType, CarouselItem, JikanAnime } from "@/types";

// Helper to map Jikan API data to our internal AnimeCard format
function mapJikanToAnimeCard(anime: JikanAnime): AnimeCardType {
  return {
    id: anime.mal_id.toString(),
    anikotoId: anime.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), // Fallback slug
    malId: anime.mal_id,
    anilistId: null,
    title: anime.title_english || anime.title,
    titleEnglish: anime.title_english,
    titleJapanese: anime.title_japanese,
    image: anime.images.webp.large_image_url || anime.images.jpg.large_image_url,
    bannerImage: null,
    type: anime.type,
    status: anime.status,
    rating: anime.score,
    episodes: anime.episodes,
    genres: anime.genres.map((g) => g.name),
    year: anime.year,
    synopsis: anime.synopsis,
  };
}

function mapJikanToCarousel(anime: JikanAnime): CarouselItem {
  return {
    id: anime.mal_id.toString(),
    anikotoId: anime.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title: anime.title_english || anime.title,
    titleEnglish: anime.title_english,
    image: anime.images.webp.large_image_url || anime.images.jpg.large_image_url,
    bannerImage: anime.trailer?.images?.maximum_image_url || anime.images.webp.large_image_url,
    synopsis: anime.synopsis,
    rating: anime.score,
    type: anime.type,
    genres: anime.genres.map((g) => g.name),
    episodes: anime.episodes,
    year: anime.year,
  };
}

async function HomeHero() {
  const trendingResponse = await JikanService.getTrending(1, 10);
  const carouselItems = trendingResponse.data.map(mapJikanToCarousel);
  return <HeroBanner items={carouselItems} />;
}

async function TrendingRow() {
  const trendingResponse = await JikanService.getTrending(1, 15);
  const animeCards = trendingResponse.data.map(mapJikanToAnimeCard);

  return (
    <AnimeRow title="Trending Now" subtitle="Top airing anime right now" href="/trending">
      {animeCards.map((anime, index) => (
        <AnimeCard key={anime.id} anime={anime} index={index} size="md" showRank rank={index + 1} />
      ))}
    </AnimeRow>
  );
}

async function PopularRow() {
  const popularResponse = await JikanService.getPopular(1, 15);
  const animeCards = popularResponse.data.map(mapJikanToAnimeCard);

  return (
    <AnimeRow title="All-Time Popular" subtitle="The most favorited anime of all time" href="/popular">
      {animeCards.map((anime, index) => (
        <AnimeCard key={anime.id} anime={anime} index={index} size="md" />
      ))}
    </AnimeRow>
  );
}

async function TopRatedRow() {
  const topRatedResponse = await JikanService.getTopRated(1, 15);
  const animeCards = topRatedResponse.data.map(mapJikanToAnimeCard);

  return (
    <AnimeRow title="Highest Rated" subtitle="Critically acclaimed masterpieces" href="/top-rated">
      {animeCards.map((anime, index) => (
        <AnimeCard key={anime.id} anime={anime} index={index} size="md" />
      ))}
    </AnimeRow>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col gap-8 pb-12">
      <Suspense fallback={<HeroSkeleton />}>
        <HomeHero />
      </Suspense>

      <div className="space-y-12 mt-8">
        <Suspense fallback={<div className="section-container"><AnimeRowSkeleton /></div>}>
          <TrendingRow />
        </Suspense>

        <Suspense fallback={<div className="section-container"><AnimeRowSkeleton /></div>}>
          <PopularRow />
        </Suspense>

        <Suspense fallback={<div className="section-container"><AnimeRowSkeleton /></div>}>
          <TopRatedRow />
        </Suspense>
      </div>
    </div>
  );
}
