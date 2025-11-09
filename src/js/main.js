import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import { ScrollSmoother } from "gsap/all";
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

var plage = gsap.timeline({
  scrollTrigger: {
    trigger: ".container-2",
    markers: true,
    pin: true,
    scrub: 2,
  },
});

plage.to(".scroll-fg", {
  y: "-100%",
});

plage.to(
  ".scroll-mg",
  {
    y: "-60%",
  },
  0
);

plage.to(
  ".scroll-bg",
  {
    y: "-150%",
  },
  0
);

plage.to(
  ".appear-first",
  {
    opacity: 1,
    duration: 0.1,
  },
  0.02
);

plage.to(
  ".appear-first",
  {
    opacity: 0,
    duration: 0.1,
  },
  0.32
);

plage.to(
  ".appear-second",
  {
    opacity: 1,
    duration: 0.1,
  },
  0.16
);

plage.to(
  ".appear-second",
  {
    opacity: 0,
    duration: 0.1,
  },
  0.32
);

var flotte = gsap.timeline({
  scrollTrigger: {
    trigger: ".container-3",
    markers: true,
    pin: true,
    scrub: 2,
  },
});

flotte.to(
  ".appear",
  {
    y: -0,
    opacity: 1,
    duration: 0.05,
  },
  0
);

flotte.to(
  ".appear",
  {
    y: -200,
    opacity: 0,
    duration: 0.05,
  },
  0.15
);

var multiple = gsap.timeline({
  scrollTrigger: {
    trigger: ".container-4",
    markers: true,
    pin: true,
    scrub: 2,
  },
});

multiple.to(".appear-first-left", {
  y: -200,
  opacity: 1,
  duration: 0.02,
});

multiple.to(
  ".appear-first-right",
  {
    y: -200,
    opacity: 1,
    duration: 0.02,
  },
  0.02
);

multiple.to(
  ".appear-second-left",
  {
    y: -200,
    opacity: 1,
    duration: 0.02,
  },
  0.04
);

multiple.to(
  ".appear-second-right",
  {
    y: -200,
    opacity: 1,
    duration: 0.02,
  },
  0.06
);
