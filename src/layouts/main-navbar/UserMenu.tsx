"use client";

import {
  Avatar,
  Button,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { FaDumbbell, FaUser, FaSignOutAlt } from "react-icons/fa";
import { getDicebearAvatarUrl } from "@/shared/lib/avatar";
import { ghostHover } from "./navStyles";

type UserMenuProps = {
  username: string;
  onLogout: () => void;
};

const itemHover = { bg: "gray.100" };

export default function UserMenu({ username, onLogout }: UserMenuProps) {
  return (
    <Menu>
      <MenuButton as={Button} variant="ghost" color="black" _hover={ghostHover}>
        <Avatar
          size="sm"
          name={username}
          src={getDicebearAvatarUrl(username)}
          bg="brand.400"
        />
      </MenuButton>
      <MenuList
        bg="white"
        color="black"
        border="1px solid"
        borderColor="gray.100"
        boxShadow="md"
      >
        <MenuItem
          icon={<FaUser />}
          onClick={() => (window.location.href = "/profile")}
          bg="white"
          _hover={itemHover}
        >
          Profile
        </MenuItem>
        <MenuItem
          icon={<FaDumbbell />}
          onClick={() => (window.location.href = "/trainings")}
          bg="white"
          _hover={itemHover}
        >
          Trainings
        </MenuItem>
        <MenuDivider />
        <MenuItem
          icon={<FaSignOutAlt />}
          onClick={onLogout}
          bg="white"
          color={"red.400"}
          _hover={itemHover}
        >
          Logout
        </MenuItem>
      </MenuList>
    </Menu>
  );
}
