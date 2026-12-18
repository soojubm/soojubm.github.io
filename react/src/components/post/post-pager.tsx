import { Pager } from '../link/pager'
import { postPagerStyles } from './post.css'

export interface PostPagerItem {
  href: string
  title: string
}

export interface PostPagerProps {
  previous?: PostPagerItem
  next?: PostPagerItem
}

export function PostPager({ previous, next }: PostPagerProps) {
  return (
    <div className={postPagerStyles}>
      <Pager
        aria-label="글 이동"
        previous={
          previous && { href: previous.href, heading: previous.title, description: '이전 글' }
        }
        next={next && { href: next.href, heading: next.title, description: '다음 글' }}
      />
    </div>
  )
}
