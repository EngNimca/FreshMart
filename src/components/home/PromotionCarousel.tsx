"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import type {
  ReactNode,
  PointerEvent,
  MouseEvent,
} from "react";

import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

interface PromotionCarouselProps {
  slides: ReactNode[];
  layout?: "promotion" | "products";
  ariaLabel?: string;
  suspended?: boolean;
}

interface DragGesture {
  pointerId: number;
  startX: number;
  startY: number;
  moved: boolean;
}

const AUTO_PLAY_DELAY = 3000;
const TRANSITION_DURATION = 1000;

const BREAKPOINTS = [
  "(min-width: 640px)",
  "(min-width: 768px)",
  "(min-width: 1024px)",
  "(prefers-reduced-motion: reduce)",
];

function subscribeBrowserPreferences(
  callback: () => void
) {
  const queries = BREAKPOINTS.map((query) =>
    window.matchMedia(query)
  );

  queries.forEach((query) =>
    query.addEventListener("change", callback)
  );

  return () => {
    queries.forEach((query) =>
      query.removeEventListener("change", callback)
    );
  };
}

function getVisibleProducts() {
  if (window.matchMedia("(min-width: 1024px)").matches) {
    return 4;
  }

  if (window.matchMedia("(min-width: 768px)").matches) {
    return 3;
  }

  if (window.matchMedia("(min-width: 640px)").matches) {
    return 2;
  }

  return 1;
}

function getReducedMotion() {
  return window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
}

function getServerVisibleProducts() {
  return 1;
}

function getServerReducedMotion() {
  return false;
}

function normalizeIndex(index: number, count: number) {
  return ((index % count) + count) % count;
}

export default function PromotionCarousel({
  slides,
  layout = "promotion",
  ariaLabel = "Freshmart promotions",
  suspended = false,
}: PromotionCarouselProps) {
  const slideCount = slides.length;

  const [position, setPosition] = useState(slideCount);
  const [moving, setMoving] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pointerActive, setPointerActive] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const viewportRef = useRef<HTMLDivElement>(null);

  const gestureRef = useRef<DragGesture | null>(null);

  const suppressClick = useRef(false);

  const responsiveCount = useSyncExternalStore(
    subscribeBrowserPreferences,
    getVisibleProducts,
    getServerVisibleProducts
  );

  const reducedMotion = useSyncExternalStore(
    subscribeBrowserPreferences,
    getReducedMotion,
    getServerReducedMotion
  );

  const isProductLayout = layout === "products";

  const visibleCount = isProductLayout
    ? responsiveCount
    : responsiveCount === 4
      ? 2
      : 1;

  const repeatedSlides = [
    ...slides,
    ...slides,
    ...slides,
  ];

  const activeIndex =
    slideCount > 0
      ? normalizeIndex(position, slideCount)
      : 0;

  const trackLayout = isProductLayout
    ? "[--slide-step:100%] sm:[--slide-step:50%] md:[--slide-step:33.333333%] lg:[--slide-step:25%]"
    : "[--slide-step:100%] lg:[--slide-step:50%]";

  const slideLayout = isProductLayout
    ? "w-full sm:w-1/2 md:w-1/3 lg:w-1/4"
    : "w-full lg:w-1/2";

  // Normalize the carousel after completing a transition.
  const finishMove = useCallback(() => {
    setMoving(false);

    setPosition((current) =>
      slideCount > 0
        ? slideCount + normalizeIndex(current, slideCount)
        : 0
    );
  }, [slideCount]);

  // Move the carousel forward or backward.
  const move = useCallback(
    (direction: number) => {
      if (
        moving ||
        suspended ||
        slideCount < 2 ||
        direction === 0
      ) {
        return;
      }

      setDragOffset(0);
      setDragging(false);

      if (reducedMotion) {
        setPosition(
          (current) =>
            slideCount +
            normalizeIndex(current + direction, slideCount)
        );

        return;
      }

      setMoving(true);
      setPosition((current) => current + direction);
    },
    [moving, suspended, reducedMotion, slideCount]
  );

  // Automatically display the next slide.
  useEffect(() => {
    if (
      slideCount < 2 ||
      hovered ||
      focused ||
      paused ||
      moving ||
      pointerActive ||
      reducedMotion ||
      suspended
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      move(1);
    }, AUTO_PLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [
    slideCount,
    hovered,
    focused,
    paused,
    moving,
    pointerActive,
    reducedMotion,
    suspended,
    move,
  ]);

  // Transition fallback.
  useEffect(() => {
    if (!moving) return;

    const timer = window.setTimeout(
      finishMove,
      TRANSITION_DURATION + 80
    );

    return () => window.clearTimeout(timer);
  }, [moving, finishMove]);

  // Begin mouse dragging or touch swiping.
  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (
      !event.isPrimary ||
      (event.pointerType === "mouse" && event.button !== 0)
    ) {
      return;
    }

    suppressClick.current = false;

    if (moving || suspended || slideCount < 2) {
      return;
    }

    gestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };

    setPointerActive(true);
  }

  // Follow the user's pointer smoothly.
  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    const gesture = gestureRef.current;

    if (
      !gesture ||
      gesture.pointerId !== event.pointerId
    ) {
      return;
    }

    const moveX = event.clientX - gesture.startX;
    const moveY = event.clientY - gesture.startY;

    if (!gesture.moved) {
      if (
        Math.abs(moveX) < 8 &&
        Math.abs(moveY) < 8
      ) {
        return;
      }

      // Preserve normal vertical page scrolling.
      if (Math.abs(moveY) > Math.abs(moveX)) {
        gestureRef.current = null;
        setPointerActive(false);
        return;
      }

      gesture.moved = true;

      event.currentTarget.setPointerCapture(
        event.pointerId
      );

      setDragging(true);
    }

    const viewportWidth =
      viewportRef.current?.clientWidth ?? 400;

    const cardWidth = viewportWidth / visibleCount;

    setDragOffset(
      Math.max(-cardWidth, Math.min(cardWidth, moveX))
    );
  }

  // Finish dragging and snap to the next product.
  function handlePointerUp(
    event: PointerEvent<HTMLDivElement>
  ) {
    const gesture = gestureRef.current;

    if (
      !gesture ||
      gesture.pointerId !== event.pointerId
    ) {
      return;
    }

    const distance = event.clientX - gesture.startX;

    const viewportWidth =
      viewportRef.current?.clientWidth ?? 400;

    const cardWidth = viewportWidth / visibleCount;

    const threshold = Math.max(
      40,
      Math.min(90, cardWidth * 0.15)
    );

    gestureRef.current = null;

    setPointerActive(false);
    setDragging(false);

    if (gesture.moved) {
      suppressClick.current = true;

      if (distance < -threshold) {
        move(1);
        return;
      }

      if (distance > threshold) {
        move(-1);
        return;
      }

      if (!reducedMotion) {
        setMoving(true);
      }
    }

    setDragOffset(0);
  }

  // Cancel an unfinished gesture.
  function handlePointerCancel() {
    const gesture = gestureRef.current;

    if (!gesture) return;

    gestureRef.current = null;

    if (gesture.moved) {
      suppressClick.current = true;

      if (!reducedMotion) {
        setMoving(true);
      }
    }

    setPointerActive(false);
    setDragging(false);
    setDragOffset(0);
  }

  // Prevent accidental clicks while dragging.
  function handleClickCapture(
    event: MouseEvent<HTMLDivElement>
  ) {
    if (suppressClick.current && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
    }

    suppressClick.current = false;
  }

  // Navigate directly to a selected indicator.
  function goToSlide(index: number) {
    let direction = index - activeIndex;

    if (direction > slideCount / 2) {
      direction -= slideCount;
    } else if (direction < -slideCount / 2) {
      direction += slideCount;
    }

    move(direction);
  }

  if (slideCount === 0) return null;

  if (slideCount === 1) {
    return <div>{slides[0]}</div>;
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) {
          setFocused(true);
        }
      }}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setFocused(false);
        }
      }}
      className="relative"
    >
      {/* Accessible animation control */}
      {!reducedMotion && (
        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          className="sr-only focus:not-sr-only focus:mb-3 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          {paused
            ? "Resume automatic sliding"
            : "Pause automatic sliding"}
        </button>
      )}

      {/* Carousel viewport */}
      <div
        ref={viewportRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onLostPointerCapture={handlePointerCancel}
        onPointerLeave={() => {
          if (
            gestureRef.current &&
            !gestureRef.current.moved
          ) {
            handlePointerCancel();
          }
        }}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className={`-mx-3 touch-pan-y select-none overflow-hidden py-1 ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Smooth infinite track */}
        <div
          className={`flex items-stretch ${trackLayout} ${
            moving && !dragging
              ? "transition-transform duration-[1000ms] ease-[cubic-bezier(0.45,0,0.55,1)] motion-reduce:transition-none"
              : "transition-none"
          } ${
            moving || dragging
              ? "will-change-transform"
              : ""
          }`}
          style={{
            transform: `translate3d(calc(var(--slide-step) * ${-position} + ${dragOffset}px), 0, 0)`,
          }}
          onTransitionEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.propertyName === "transform"
            ) {
              finishMove();
            }
          }}
        >
          {repeatedSlides.map((slide, index) => {
            const visible =
              index >= position &&
              index < position + visibleCount;

            return (
              <div
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${(index % slideCount) + 1} of ${slideCount}`}
                aria-hidden={!visible}
                inert={!visible}
                className={`flex shrink-0 px-3 ${slideLayout} [&>*]:w-full [&>*]:min-w-0`}
              >
                {slide}
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel navigation */}
      <div className="mt-5 flex items-center justify-center gap-3">
        {/* Previous */}
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous slide"
          className="grid size-10 place-items-center rounded-lg border border-border bg-white text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
        >
          <FiChevronLeft size={22} aria-hidden="true" />
        </button>

        {/* Slide indicators */}
        <div
          role="group"
          aria-label="Choose slide"
          className="flex items-center gap-1"
        >
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={
                activeIndex === index ? "true" : undefined
              }
              onClick={() => goToSlide(index)}
              className="grid size-8 place-items-center"
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-6 bg-primary"
                    : "w-2 bg-border"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Next */}
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next slide"
          className="grid size-10 place-items-center rounded-lg border border-border bg-white text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
        >
          <FiChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}