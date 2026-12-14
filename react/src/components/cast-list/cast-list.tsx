import { ListItem, ListItemGroup, listItemInteractiveStyles } from '../list-item'
import { castListStyles } from './cast-list.css'

export interface CastMember {
  name: string
  /** 감독·주연처럼 크레딧에 적히는 배역 표기. */
  credit: string
  href: string
  imageSrc?: string
}

export interface CastListProps {
  casts: CastMember[]
}

export function CastList({ casts }: CastListProps) {
  return (
    <div className={castListStyles}>
      <ListItemGroup>
        {casts.map(cast => (
          <div key={cast.href + cast.name}>
            <a href={cast.href} className={listItemInteractiveStyles}>
              <ListItem
                size="large"
                label={cast.name}
                description={cast.credit}
                avatar={{ src: cast.imageSrc ?? '', shape: 'circle' }}
              />
            </a>
          </div>
        ))}
      </ListItemGroup>
    </div>
  )
}
