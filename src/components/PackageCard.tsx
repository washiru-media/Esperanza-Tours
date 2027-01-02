import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

type Props = {
  name: string;
  location: string;
  days: string;
  price: string;
  image: string;
  tag: string;
};

export default function PackageCard(p: Props) {
  return (
    <article className="package-card group">
      <Link href="/booking" className="package-card-media" aria-label={`Enquire about ${p.name}`}>
        <img src={p.image} alt={p.name} loading="lazy" />
        <span className="package-card-tag">{p.tag}</span>
        <span className="package-card-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
      </Link>
      <div className="package-card-body">
        <p className="package-card-location"><MapPin size={13} /> {p.location}</p>
        <h3 className="serif package-card-title">{p.name}</h3>
        <div className="package-card-meta">
          <span>{p.days}</span>
          <strong>{p.price}</strong>
        </div>
        <Link href="/booking" className="package-card-link">
          Explore this journey <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
