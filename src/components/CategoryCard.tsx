import Image from 'next/image';
import Link from 'next/link';
import { Category } from '@/types';
import { getImageUrl } from '@/lib/utils';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/${category.slug}`} className="group">
      <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100">
        <Image
          src={getImageUrl(category.image)}
          alt={category.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-400 transition-colors">
            {category.name}
          </h3>
          <p className="text-sm text-gray-200">
            {category.productCount} produits
          </p>
        </div>
      </div>
    </Link>
  );
}
