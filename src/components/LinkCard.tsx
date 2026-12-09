import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
};

export default function LinkCard({ link }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-xl border border-neutral-300 px-5 py-4 transition hover:-translate-y-0.5 hover:border-neutral-500 hover:shadow-md dark:border-neutral-700 dark:hover:border-neutral-400"
    >
      <div>
        <p className="font-semibold">{link.title}</p>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          {link.description}
        </p>
      </div>
      <span
        aria-hidden="true"
        className="text-neutral-400 transition group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}
