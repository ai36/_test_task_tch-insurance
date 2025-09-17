import { useEffect } from "react";
import styles from "./hero.module.css";
import { Button, CallbackForm, Container, Logo } from "@/components";

export const Hero = () => {
  const handleCTAClick = (e) => {
    e.preventDefault();
    console.log("cta_click");
  };

  useEffect(() => {
    console.log("page_view");
  }, []);

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.content}>
          <Logo />
          <div className={styles.textBox}>
            <h1 className={styles.title}>
              Stop Overpaying and Start Saving Today!
            </h1>
            <p className={styles.subtitle}>
              Save up to <span className={styles.accent}>$715</span> a year on
              car insurance — get a free consultation
            </p>
            <div className={styles.actionBox}>
              <Button
                className={styles.button}
                href="tel:+0123456789"
                text="Call Now"
                icon="phone"
                variant="primary"
                onClick={(e) => handleCTAClick(e)}
              />
              <CallbackForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
