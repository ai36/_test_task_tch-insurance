import Image from "next/image";
import styles from "./logo.module.css";

export const Logo = () => {
  return (
    <Image
      className={styles.logo}
      src="/logo.svg"
      alt="Civil Car Policy logo"
      width={227}
      height={47}
      priority
    />
  );
};
