import { useEffect, useState } from "react";
import "./hero.css";

const Hero = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero">
      <h1 className={show ? "hero-title show" : "hero-title"}>
        Elegant Home Decor
      </h1>
      <p className={show ? "hero-subtitle show" : "hero-subtitle"}>
        Transform your space beautifully
      </p>
    </section>
  );
};

export default Hero;
