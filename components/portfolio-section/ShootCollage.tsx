import Image from "next/image";
import type { ShootPhoto } from "./shoots";

interface ShootCollageProps {
  photos: ShootPhoto[];
  title: string;
}

// Пока фото не загружены, показываем раскладку коллажа на заглушках
const PLACEHOLDER_COUNT = 5;

const spanClasses: Record<number, string> = {
  2: "col-span-2",
  4: "col-span-4",
  6: "col-span-6",
};

// Раскладка: каждые 5 фото = ряд из трёх портретных + ряд «широкое + узкое»,
// остаток (1–4 фото) раскладывается в последний ряд
function getRowSpans(count: number): number[] {
  if (count === 1) return [6];
  if (count === 2) return [4, 2];
  return [2, 2, 2];
}

function buildRows(photos: ShootPhoto[]): ShootPhoto[][] {
  const rows: ShootPhoto[][] = [];
  let index = 0;

  while (index < photos.length) {
    const remaining = photos.length - index;

    if (remaining >= 5) {
      rows.push(photos.slice(index, index + 3));
      rows.push(photos.slice(index + 3, index + 5));
      index += 5;
    } else if (remaining === 4) {
      rows.push(photos.slice(index, index + 3));
      rows.push(photos.slice(index + 3, index + 4));
      index += 4;
    } else {
      rows.push(photos.slice(index));
      index = photos.length;
    }
  }

  return rows;
}

export default function ShootCollage({ photos, title }: ShootCollageProps) {
  const collagePhotos =
    photos.length > 0
      ? photos
      : Array.from({ length: PLACEHOLDER_COUNT }, () => ({} as ShootPhoto));

  return (
    <div className="flex flex-col gap-2">
      {buildRows(collagePhotos).map((row, rowIndex) => {
        const spans = getRowSpans(row.length);

        return (
          <div key={rowIndex} className="grid grid-cols-6 gap-2">
            {row.map((photo, index) => (
              <div
                key={index}
                className={`relative overflow-hidden bg-stone-100 ${
                  spans[index] === 2 ? "aspect-[2/3]" : "aspect-[3/2]"
                } ${spanClasses[spans[index]]}`}
              >
                {photo.src && (
                  <Image
                    src={photo.src}
                    alt={photo.alt ?? title}
                    fill
                    sizes={
                      spans[index] === 6
                        ? "(max-width: 768px) 100vw, 896px"
                        : spans[index] === 4
                          ? "(max-width: 768px) 100vw, 66vw"
                          : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
