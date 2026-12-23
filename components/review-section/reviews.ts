export interface Review {
  id: string | number;
  authorName: string;
  avatarUrl?: string;
  socialLink?: {
    url: string;
    label?: string;
  };
  text: string;
}

// Общий пул отзывов: сначала новые — главная показывает первые три
export const reviews: Review[] = [
  {
    id: "1",
    authorName: "Полина",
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
    socialLink: {
      url: "https://vk.ru/id124505194",
      label: "vk.ru/id124505194",
    },
    text: "Каждая фотосессия — это маленькая жизнь, прожить которую можно без стресса, если за дело возьмется настоящий мастер своего дела. Юлия ❤️ — та, кто вам поможет. Профессия фотографа сложна и интересна одновременно. Доверяйте важные события в жизни тем, кто обладает большим опытом и успел зарекомендовать себя, как профессионал в этом деле. Потрясающая девушка, навсегда осталась в моём сердце🥰🥰",
  },
  // Временные заглушки с текстом Lorem — заменить на реальные отзывы
  {
    id: "4",
    authorName: "Кристина",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "5",
    authorName: "Ангелина",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    id: "6",
    authorName: "Вероника",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
];

export const latestReviews = reviews.slice(0, 3);
