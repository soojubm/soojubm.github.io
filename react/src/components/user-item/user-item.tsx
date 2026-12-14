import { ListItem, type ListItemAvatar, type ListItemProps } from '../list-item'

export interface UserItemProps extends Omit<ListItemProps, 'avatar' | 'emoji' | 'className'> {
  avatar?: Omit<ListItemAvatar, 'shape'>
}

// 사용자를 나타내는 행이라 아바타는 늘 원형이다.
export function UserItem({ avatar, ...rest }: UserItemProps) {
  return <ListItem {...rest} avatar={{ ...avatar, shape: 'circle' }} />
}
