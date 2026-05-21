import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { formatVnd, type Tour } from "@/lib/tours";

export function TourCard({ tour, basePath = "/user/hanh-trinh" }: { tour: Tour; basePath?: string }) {
  return (
    <Link
      to={`${basePath}/$slug`}
      params={{ slug: tour.slug }}
      className="group block bg-card border border-border/60 overflow-hidden rounded-sm hover:luxury-shadow transition-shadow"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={tour.image}
          alt={tour.name}
          loading="lazy"
          width={1280}
          height={1600}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
        />
        <div className="absolute inset-0 gradient-overlay" />
        <div className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-gold bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
          {tour.category}
        </div>
        <div className="absolute bottom-0 inset-x-0 p-6 text-primary-foreground">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-2">{tour.region} · {tour.duration}</p>
          <h3 className="font-display text-2xl leading-tight">{tour.name}</h3>
        </div>
      </div>
      <div className="p-6 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Từ</p>
          <p className="font-display text-xl text-primary">{formatVnd(tour.priceStandard)}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-sm text-primary group-hover:text-gold transition-colors">
          Khám phá <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
