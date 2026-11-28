import * as React from "react"
import { Field, Textarea } from "rrdl-styles"

export default function Example() {
  const [bio, setBio] = React.useState("")
  return (
    <Field label="Bio" className="w-full max-w-md">
      <Textarea maxLength={160} showCount value={bio} onChange={(e) => setBio(e.target.value)} />
    </Field>
  )
}
