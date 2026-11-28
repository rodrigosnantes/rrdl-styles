import {
  Field,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "rrdl-styles"

export default function Example() {
  return (
    <Field label="Região" className="w-full max-w-xs">
      {(props) => (
        <Select defaultValue="sa-east-1">
          <SelectTrigger {...props}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>América</SelectLabel>
              <SelectItem value="sa-east-1">São Paulo</SelectItem>
              <SelectItem value="us-east-1">Virgínia</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Europa</SelectLabel>
              <SelectItem value="eu-west-1">Irlanda</SelectItem>
              <SelectItem value="eu-central-1">Frankfurt</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    </Field>
  )
}
