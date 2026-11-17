import Image from 'next/image';
import Link from 'next/link';

interface PortfolioCardProps {
  imageSrc: string;
  title: string;
  description: string;
  href: string;
}

export default function PortfolioCard({
    imageSrc,
    title,
    description,
    href,
}: PortfolioCardProps) {
    return (
        <div>
            <div className="flex flex-col text-center h-full">
                <div className="relative w-full h-[450px] mb-6 overflow-hidden">
                    <Image
                        src={imageSrc}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                    />
                </div>
                <h3 className="text-2xl italic mb-3">{title}</h3>
                <p className="text-sm text-gray-600 mb-4 max-w-xs">{description}</p>
            </div>
            <div className="text-center">
                <Link href={href} className="text-sm underline text-gray-500 hover:text-black">
                    Смотреть →
                </Link>
            </div>
        </div>
    );
}