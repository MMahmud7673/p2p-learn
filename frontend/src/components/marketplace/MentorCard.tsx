import Link from "next/link";

type Props = {
  id: string;
  name: string;
  role: string;
  title: string;
  rating: number;
  next: string;
  avatar: string;
  onBook: () => void;
};

export default function MentorCard({
  id,
  name,
  role,
  title,
  rating,
  next,
  avatar,
  onBook,
}: Props) {
  return (
    <div className="bg-card-dark rounded-2xl border border-surface-dark p-6 space-y-4 hover:shadow-xl hover:shadow-primary/5 transition-all group">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <img src={avatar} className="w-14 h-14 rounded-2xl object-cover" />
          <div>
            <h4 className="font-bold">{name}</h4>
            <p className="text-xs text-muted-text">{role}</p>
            <Link
              href={`/mentor/${id}`}
              className="text-lg font-bold group-hover:text-primary transition-colors">
              {title}
            </Link>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
          {title}
        </h3>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-green-500 text-sm font-bold">{next}</span>

        <div className="flex items-center gap-1 text-amber-500">
          <span className="material-symbols-outlined text-sm">star</span>
          <span className="font-bold">{rating}</span>
        </div>
      </div>

      <button onClick={onBook}className="w-full bg-primary text-white font-bold py-3 rounded-xl">
        View Slots / Book
      </button>
    </div>
  );
}