"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import ReviewFormModal from "./ReviewFormModal";

interface ReviewModalContextValue {
  openModal: () => void;
}

const ReviewModalContext = createContext<ReviewModalContextValue | null>(null);

// Доступ к открытию модалки с формой отзыва
export function useReviewModal() {
  const context = useContext(ReviewModalContext);

  if (!context) {
    throw new Error(
      "useReviewModal должен использоваться внутри ReviewModalProvider",
    );
  }

  return context;
}

export default function ReviewModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  // Кнопка, с которой открыли форму: вернём на неё фокус после закрытия
  const triggerRef = useRef<HTMLElement | null>(null);

  const openModal = useCallback(() => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  const value = useMemo(() => ({ openModal }), [openModal]);

  return (
    <ReviewModalContext.Provider value={value}>
      {children}
      {isOpen && <ReviewFormModal onClose={closeModal} />}
    </ReviewModalContext.Provider>
  );
}
