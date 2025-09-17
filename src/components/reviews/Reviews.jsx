import Image from "next/image";
import styles from "./reviews.module.css";
import { Container } from "@/components";

export const Reviews = () => {
  return (
    <section className={styles.reviews}>
      <Container>
        <div className={styles.reviewBar}>
          <h2 className={styles.title}>Customer Reviews</h2>
          <span className={styles.desc}>
            Real feedback from real drivers. Learn how we’ve helped our
            customers save on auto insurance.
          </span>
          <Image
            className={styles.tpImageFlat}
            src="/images/trust-pilot-bar.webp"
            alt="Trustpilot label"
            width={400}
            height={38}
          />
          <Image
            className={styles.tpImageBox}
            src="/images/trust-pilot-label.webp"
            alt="Trustpilot engagement"
            width={225}
            height={83}
          />
        </div>
        <ul className={styles.reviewList}>
          {Array(3)
            .fill(null)
            .map((_, index) => (
              <li className={styles.reviewListItem} key={index}>
                <Image
                  className={styles.pic}
                  src={`/images/review0${index}.webp`}
                  alt={`review 0${index}`}
                  width={367}
                  height={343}
                />
              </li>
            ))}
        </ul>
      </Container>
    </section>
  );
};
