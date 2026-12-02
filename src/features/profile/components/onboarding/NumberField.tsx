import {
  FormControl,
  FormLabel,
  NumberInput,
  NumberInputField,
} from "@chakra-ui/react";

type NumberFieldProps = {
  label: string;
  name: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: string) => void;
  children?: React.ReactNode;
};

export default function NumberField({
  label,
  name,
  min,
  max,
  value,
  onChange,
  children,
}: NumberFieldProps) {
  return (
    <FormControl isRequired>
      <FormLabel>{label}</FormLabel>
      <NumberInput min={min} max={max} value={value} onChange={onChange}>
        <NumberInputField name={name} />
        {children}
      </NumberInput>
    </FormControl>
  );
}
