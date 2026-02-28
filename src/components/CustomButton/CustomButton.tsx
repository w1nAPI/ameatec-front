import Link from "next/link";
import styles from "./CustomButton.module.css";

type CustomButtonProps = {
  buttonText: string;
  buttonLink: string;
};

export default function CustomButton({
  buttonText,
  buttonLink,
}: CustomButtonProps) {
  return (
    <Link href={buttonLink} className={styles.button}>
      {buttonText}
    </Link>
  );
}
