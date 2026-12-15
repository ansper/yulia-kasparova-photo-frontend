import ReviewCard, { Review } from "./ReviewCard";

const latestReviews: Review[] = [
  {
    id: "1",
    authorName: "Полина",
    avatarUrl: "/images/slide-1.jpg",
    text: "Была на фотосессии у Юли всё прошло хорошо и комфортно фото получились чудесные",
  },
  {
    id: "2",
    authorName: "Кристина",
    text: "Провели с Юлей фотосессию love story, для нас было очень трепетно, так как это была наша первая парная фотосессия и мы переживали, но Юля создала невероятно комфортную атмосферу, со всем помогала, мы расслабились и все прошло шикарно! Результаты съемки пришли в обещанный срок, безумно красивые, мы очень рады, что поработали с ней и обязательно еще будем работать!",
  },
  {
    id: "3",
    authorName: "Дарья",
    avatarUrl: "/images/faq-bride.jpg",
    socialLink: {
      url: "https://vk.ru/id124505194",
      label: "vk.ru/id124505194",
    },
    text: "Каждая фотосессия — это маленькая жизнь, прожить которую можно без стресса, если за дело возьмется настоящий мастер своего дела. Юлия ❤️ — та, кто вам поможет. Профессия фотографа сложна и интересна одновременно. Доверяйте важные события в жизни тем, кто обладает большим опытом и успел зарекомендовать себя, как профессионал в этом деле. Потрясающая девушка, навсегда осталась в моём сердце🥰🥰",
  },
];

export default function ReviewSection() {
  return (
    <section aria-label="Отзывы клиентов" className="w-full bg-[#f6f5f3] py-16 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 items-start">
          {latestReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
