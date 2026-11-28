import { Folder } from "lucide-react"
import { Avatar } from "rrdl-styles"

export default function Example() {
  return (
    <>
      <Avatar name="Marina Costa" status="online">MC</Avatar>
      <Avatar name="Pedro Lima" color="neutral" status="away">PL</Avatar>
      <Avatar name="Ana Reis" color="inverse" status="offline">AR</Avatar>
      <Avatar name="Projeto Atlas" color="neutral" shape="square">
        <Folder strokeWidth={1.75} />
      </Avatar>
      <Avatar name="Foto de perfil" src="https://i.pravatar.cc/80?img=47">JS</Avatar>
    </>
  )
}
