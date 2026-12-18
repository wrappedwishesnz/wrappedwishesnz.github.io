import Image from "next/image";
import styles from "./hero.module.scss";
import { Button } from "../button";
import { Eyebrow, Paragraph, Title } from "../typography";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <Eyebrow>Handmade in Dunedin</Eyebrow>
          <Title as="h1" variant="page">
            Personalised gifts for every <em>occasion.</em>
          </Title>
          <Paragraph variant="lead">
            Custom cake toppers, party favours and gifts, made to order and
            delivered across New Zealand.
          </Paragraph>
          <div className={styles.ctas}>
            <Button href="/products">Shop all products</Button>
            <Button href="#enquiry" variant="secondary">
              Request a custom design
            </Button>
          </div>
        </div>
        <picture className={styles.art}>
          <source
            media="(max-width: 720px)"
            srcSet="/hero/honey-bee-720.webp"
          />
          <Image
            src="/hero/honey-bee-1080.webp"
            alt="Personalised first birthday cake topper with a honey bee, flowers and a glittery number one"
            width={1080}
            height={1080}
            loading="eager"
            fetchPriority="high"
          />
        </picture>
      </div>
    </section>
  );
}
