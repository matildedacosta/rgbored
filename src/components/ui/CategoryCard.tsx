import { Link } from 'react-router'
import { ROUTES } from '../../constants/routes'
import type { ProjectCategory } from '../../data/categories'
import ImagePlaceholder from './ImagePlaceholder'

type CategoryCardProps = {
  category: ProjectCategory
}

function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      to={ROUTES.category(category.slug)}
      className="flex flex-col rounded-2xl border border-primary-dark p-3 transition-colors hover:bg-primary-light/40"
    >
      <ImagePlaceholder src={category.image} alt="" className="aspect-square w-full rounded-xl" />
      <h2 className="mt-3 text-3xl">{category.name}</h2>
    </Link>
  )
}

export default CategoryCard
