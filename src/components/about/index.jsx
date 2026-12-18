import Image from "next/image";
import Reveal from "../reveals";
import { Eyebrow, Paragraph, Title } from "../typography";
import styles from "./about.module.scss";

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.inner}>
        <Reveal as="div" className={styles.art} aria-hidden="true">
          <Image
            className={styles.image}
            src={"/about.png"}
            alt="WrappedWishes family-run personalised gift studio in Dunedin"
            width={1600}
            height={900}
          />
        </Reveal>

        <Reveal as="div" className={styles.copy}>
          <Eyebrow className={styles.eyebrow}>About</Eyebrow>

          <Title>A little family studio, big on detail.</Title>
          <Paragraph>
            I started WrappedWishes to turn my love of crafting into something
            of my own. In our Dunedin home studio, I design, cut and wrap each
            order by hand, usually with my little one nearby.
          </Paragraph>
          <Paragraph>
            My husband helps with the technical side, and my two trusty studio
            partners, my printer and Cricut, rarely get a day off!
          </Paragraph>
          <Paragraph>
            My favourite part is taking a name, a party theme or a family memory
            and turning it into something just for you.
          </Paragraph>
        </Reveal>
      </div>
    </section>
  );
}
