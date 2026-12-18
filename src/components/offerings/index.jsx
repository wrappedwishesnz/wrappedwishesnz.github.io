import Image from "next/image";
import Link from "next/link";
import { activeCategories } from "@/data";
import { getCategoryPath } from "@/data/categories";
import { recentCreations } from "@/data/content";
import { getProductBySlug } from "@/data/products";
import styles from "./offerings.module.scss";
import { Title } from "../typography";

export default function Offerings() {
  return (
    <PhotoGrid
      id="offerings"
      title="Shop by category"
      items={activeCategories.map(category => ({
        href: getCategoryPath(category.slug),
        image: category.image,
        name: category.name,
      }))}
    />
  );
}

export function RecentCreations() {
  const items = recentCreations
    .filter(item => getProductBySlug(item.productSlug))
    .map(item => ({
      href: `/product/${item.productSlug}`,
      image: item.image,
      name: item.caption,
    }));

  return <PhotoGrid id="gallery" title="Recent creations" items={items} />;
}

function PhotoGrid({ id, title, items }) {
  if (!items.length) return null;

  return (
    <section className={styles.offerings} id={id}>
      <div className={styles.wrap}>
        <Title>{title}</Title>
        <div className={styles.grid}>
          {items.map(item => (
            <Link key={item.image} href={item.href} className={styles.link}>
              <Image src={item.image} alt="" width={600} height={600} />
              <Title as="h3" variant="card">
                {item.name}
              </Title>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
