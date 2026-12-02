import { List, ListIcon, ListItem, Text } from "@chakra-ui/react";
import { FaCheck } from "react-icons/fa";

type PlanFeatureListProps = {
  features: string[];
  isHighlighted: boolean;
};

export default function PlanFeatureList({
  features,
  isHighlighted,
}: PlanFeatureListProps) {
  return (
    <>
      <Text
        fontSize="xs"
        fontWeight="bold"
        letterSpacing="wider"
        color={isHighlighted ? "gray.500" : "gray.400"}
        mb={4}
      >
        WHAT&apos;S INCLUDED
      </Text>
      <List spacing={3}>
        {features.map((feature) => (
          <ListItem
            key={feature}
            display="flex"
            alignItems="center"
            fontSize="sm"
            color={isHighlighted ? "gray.200" : "gray.700"}
          >
            <ListIcon
              as={FaCheck}
              boxSize={3}
              color={isHighlighted ? "brand.300" : "brand.500"}
            />
            {feature}
          </ListItem>
        ))}
      </List>
    </>
  );
}
