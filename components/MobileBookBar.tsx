"use client";

import { useEffect, useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { cn } from "@/lib/utils";

// Phone-only booking bar: slides up once the hero has scrolled away and gets
// out of the way again when the contact section (which has its own booking
// button) comes into view.
export function MobileBookBar() {
  const booking = useBooking();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      setShow(
        hero.getBoundingClientRect().bottom < 0 &&
          contact.getBoundingClientRect().top > window.innerHeight
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      inert={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 px-3.5 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:hidden",
        show ? "translate-y-0" : "translate-y-[110%]"
      )}
    >
      <button
        type="button"
        onClick={booking.open}
        className="flex w-full items-center justify-between rounded-[10px] bg-primary px-5 py-4 text-base font-semibold leading-none text-primary-foreground"
      >
        Book a discovery call
        <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
