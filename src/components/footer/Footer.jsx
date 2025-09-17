import Image from "next/image";
import { Container } from "@/components";
import styles from "./footer.module.css";
import { DISCLAMER, FOOTER_LINKS } from "@/constants";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footerBox}>
          <div className={styles.highLights}>
            <h2 className={styles.title}>Highlighted On</h2>
            <ul className={styles.logoList}>
              {Array(6)
                .fill(null)
                .map((_, index) => (
                  <li className={styles.logoListItem} key={`logo0${index}`}>
                    <Image
                      className={styles.tpImageBox}
                      src={`/images/logo0${index}.webp`}
                      alt={`Highlight logo 0${index}`}
                      width={225}
                      height={83}
                    />
                  </li>
                ))}
            </ul>
          </div>
          <p className={styles.textBox}>{DISCLAMER}</p>
          <ul className={styles.linksList}>
            {FOOTER_LINKS.map((item) => (
              <li className={styles.linkItem} key={item.name}>
                {item.href ? (
                  <a
                    className={styles.link}
                    href={item?.href}
                    target={item?.target}
                    rel={item?.rel}
                  >
                    {item.name}
                  </a>
                ) : (
                  <span className={styles.link}>{item.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
};
