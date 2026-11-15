import PortfolioCard from './PortfolioCard';

const portfolioItems = [
  {
    id: 1,
    imageSrc: '/images/family-story.jpg',
    title: 'Family Story',
    description: 'Вы хотите сохранить драгоценные моменты вашей жизни, навсегда запечатлеть теплоту и любовь, которые царят в вашей семье? Тогда добро пожаловать ко мне на семейную фотосессию!',
    href: '/portfolio/family',
  },
  {
    id: 2,
    imageSrc: '/images/love-story.jpg',
    title: 'Love story',
    description: 'Съемка влюбленной пары — это одно из самых романтичных и трогательных событий. В такие моменты важно уловить искренние эмоции и чувства, которые испытывают герои кадра',
    href: '/portfolio/love-story',
  },
  {
    id: 3,
    imageSrc: '/images/wedding-story.jpg',
    title: 'Wedding story',
    description: 'Свадебный день — это одно из самых значимых и запоминающихся событий в жизни каждой пары, и важно, чтобы каждый момент был запечатлен на фотографиях.',
    href: '/portfolio/wedding',
  },
];

export default function PortfolioSection() {
  return (
    <section className="max-w-6xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl mb-2">Каждая история особенная</h2>
        <p className="text-sm text-gray-600">и я помогаю рассказать её с помощью камеры</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {portfolioItems.map((item) => (
          <PortfolioCard
            key={item.id}
            imageSrc={item.imageSrc}
            title={item.title}
            description={item.description}
            href={item.href}
          />
        ))}
      </div>
    </section>
  );
}
