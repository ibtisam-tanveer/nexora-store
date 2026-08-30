import Star from "@modules/common/icons/star"
import { Text } from "@modules/common/components/ui"

type RatingStarsProps = {
  rating?: number
  count?: number
  size?: string | number
  className?: string
}

/**
 * Placeholder rating display. Renders "No reviews yet" until the reviews
 * module (separate follow-up) supplies real `rating`/`count` values — kept
 * as its own component so that seam doesn't require touching card/PDP
 * layout again later.
 */
const RatingStars = ({
  rating,
  count,
  size = "14",
  className,
}: RatingStarsProps) => {
  if (!rating || !count) {
    return (
      <div className={className}>
        <Text className="text-xsmall-regular text-grey-40">
          No reviews yet
        </Text>
      </div>
    )
  }

  const rounded = Math.round(rating)

  return (
    <div className={`flex items-center gap-1 ${className ?? ""}`}>
      <div className="flex items-center gap-px text-accent-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={size} filled={i < rounded} />
        ))}
      </div>
      <Text className="text-xsmall-regular text-grey-50">
        {rating.toFixed(1)} ({count})
      </Text>
    </div>
  )
}

export default RatingStars
