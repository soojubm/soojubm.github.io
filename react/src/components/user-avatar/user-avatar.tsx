import { Avatar, type AvatarSize } from '../avatar'

export interface UserAvatarProps {
  name?: string
  src?: string
  size?: AvatarSize
  'aria-label'?: string
}

// 사람 이름의 앞 글자. 공백으로 나뉘면 두 단어까지 딴다.
const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()

export function UserAvatar({
  name = '',
  src,
  size = '40',
  'aria-label': ariaLabel,
}: UserAvatarProps) {
  return (
    <Avatar shape="circle" size={size} src={src || undefined} aria-label={ariaLabel || undefined}>
      {getInitials(name) || undefined}
    </Avatar>
  )
}
