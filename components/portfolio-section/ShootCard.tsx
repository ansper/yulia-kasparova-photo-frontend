import Image from "next/image";
import Link from "next/link";

interface ShootCardProps {
  title: string;
  imageSrc?: string;
  href?: string;
}

// Подчёркивание названия: появляется от центра к краям при наведении на карточку (фото или текст)
const titleUnderlineClasses =
  "relative inline-block text-stone-700 transition-colors duration-300 group-hover:text-stone-900 after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100";

export default function ShootCard({ title, imageSrc, href }: ShootCardProps) {
  const content = (
    <>
      <div className="relative aspect-[8/7] w-full overflow-hidden bg-stone-100">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        )}
      </div>

      <h3 className="mt-6 text-center text-[13px] font-light tracking-[0.06em] md:mt-7">
        <span className={titleUnderlineClasses}>{title}</span>
      </h3>
    </>
  );

  if (href) {
    return (
      <Link href={href} className="group flex cursor-pointer flex-col items-center">
        {content}
      </Link>
    );
  }

  return <article className="group flex flex-col items-center">{content}</article>;
}

