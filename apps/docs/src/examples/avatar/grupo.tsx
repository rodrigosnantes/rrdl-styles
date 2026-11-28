import { Avatar, AvatarGroup } from "rrdl-styles"

export default function Example() {
  return (
    <AvatarGroup aria-label="Time do projeto: 4 pessoas e mais 5" extra={5}>
      <Avatar size="sm">MC</Avatar>
      <Avatar size="sm" color="neutral">PL</Avatar>
      <Avatar size="sm" color="inverse">AR</Avatar>
      <Avatar size="sm">JS</Avatar>
    </AvatarGroup>
  )
}
