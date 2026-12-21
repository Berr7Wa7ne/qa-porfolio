import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const About1 = ({ clientHeight }) => {
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap
        .timeline({
          defaults: { ease: "none", duration: 0.1 },
        })
        .fromTo(
          quoteRef.current.querySelector(".about-1"),
          { opacity: 0.2 },
          { opacity: 1 }
        )
        .to(quoteRef.current.querySelector(".about-1"), {
          opacity: 0.2,
          delay: 0.5,
        })
        .fromTo(
          quoteRef.current.querySelector(".about-2"),
          { opacity: 0.2 },
          { opacity: 1 },
          "<"
        )
        .to(quoteRef.current.querySelector(".about-2"), {
          opacity: 0.2,
          delay: 1,
        });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "center 80%",
        end: "center top",
        scrub: 0,
        animation: tl,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-label="About" className="w-full relative select-none">
      <div
        className={`${
          clientHeight > 650 ? "pt-28 pb-16" : "pt-80 pb-72"
        } section-container`}
      >
        <h2
          ref={quoteRef}
          className="font-medium text-xl md:text-3xl lg:text-4xl text-center"
        >
          <span className="about-1 leading-tight">
            I&apos;m a QA Automation Engineer with a strong background in
            Software Engineering and hands-on experience designing test
            infrastructure, developing automated regression frameworks,
            and ensuring software quality across web, mobile, and
            enterprise applications. Skilled in Playwright,
            Appium, Jest, API testing with Postman, and CI/CD integration
            using GitHub Actions and CircleCI. Experienced in manual and
            exploratory testing, database validation, defect investigation,
            code-level root cause analysis, third-party API integrations,
            and business logic validation.{" "}
          </span>

          <span className="about-2 leading-tight">
            Proficient in AI-assisted engineering using Cursor, Claude Code,
            and GitHub Copilot, applying rigorous human review to ensure
            correctness, reliability, and maintainability. Backed by
            extensive software engineering experience across React,
            Next.js, TypeScript, Node.js, and PostgreSQL, with a
            product-minded approach to delivering dependable, scalable,
            and high-quality software solutions.{" "}
          </span>
        </h2>
      </div>
    </section>
  );
};

export default About1;
