import { Text } from '../text'
import { FilterButtonGroup, type FilterOption } from '../toggle-button'
import { mediaFilterGroupStyles, mediaFilterLabelStyles, mediaFilterStyles } from './media-list.css'

export interface MediaFilterProps {
  label?: string
  options?: FilterOption[]
  onChange?: (detail: { values: string[] }) => void
}

export function MediaFilter({ label = '', options = [], onChange }: MediaFilterProps) {
  return (
    <div className={mediaFilterStyles}>
      <span aria-hidden="true" className={mediaFilterLabelStyles}>
        <Text size="12" color="light">
          {label}
        </Text>
      </span>
      <FilterButtonGroup
        mode="single"
        aria-label={label}
        options={options}
        className={mediaFilterGroupStyles}
        onChange={onChange}
      />
    </div>
  )
}
