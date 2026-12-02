"use client";

import { useState } from "react";
import {
  IconButton,
  Input,
  InputGroup,
  InputProps,
  InputRightElement,
} from "@chakra-ui/react";
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";

type PasswordInputProps = Omit<InputProps, "type"> & {
  groupSize?: InputProps["size"];
  toggleSize?: "sm" | "md" | "lg";
  isVisible?: boolean;
  onToggleVisibility?: () => void;
};

export default function PasswordInput({
  groupSize,
  toggleSize,
  isVisible,
  onToggleVisibility,
  isDisabled,
  ...inputProps
}: PasswordInputProps) {
  const [localVisible, setLocalVisible] = useState(false);
  const visible = isVisible ?? localVisible;
  const toggle = onToggleVisibility ?? (() => setLocalVisible(!localVisible));

  return (
    <InputGroup size={groupSize}>
      <Input
        type={visible ? "text" : "password"}
        isDisabled={isDisabled}
        {...inputProps}
      />
      <InputRightElement>
        <IconButton
          variant="ghost"
          aria-label={visible ? "Hide password" : "Show password"}
          icon={visible ? <ViewOffIcon /> : <ViewIcon />}
          size={toggleSize}
          onClick={toggle}
          isDisabled={isDisabled}
        />
      </InputRightElement>
    </InputGroup>
  );
}
