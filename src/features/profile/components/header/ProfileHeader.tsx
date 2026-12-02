"use client";

import {
  Box,
  CardBody,
  Flex,
  Skeleton,
  SkeletonCircle,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { useAuth } from "@/features/auth/context/AuthProvider";
import useUserProfile from "../../hooks/useUserProfile";
import SurfaceCard from "@/shared/components/ui/SurfaceCard";
import EditProfileModal from "../edit-profile/EditProfileModal";
import DeleteAccountModal from "../delete-account/DeleteAccountModal";
import ProfileSummary from "./ProfileSummary";
import ProfileActions from "./ProfileActions";

const ProfileHeader: React.FC = () => {
  const { user, isLoading: isAuthLoading, updateUser } = useAuth();
  const {
    data: profile,
    loading: isProfileLoading,
    error,
  } = useUserProfile(user?.id);
  const editModal = useDisclosure();
  const deleteModal = useDisclosure();

  if (isAuthLoading || isProfileLoading)
    return (
      <SurfaceCard overflow="hidden">
        <Skeleton h={{ base: "96px", md: "128px" }} />
        <CardBody px={{ base: 5, md: 8 }} pb={6}>
          <Flex align="flex-end" gap={5}>
            <SkeletonCircle size="28" mt="-56px" />
            <Box flex={1}>
              <Skeleton h="28px" w="200px" mb={3} />
              <Skeleton h="16px" w="260px" />
            </Box>
          </Flex>
        </CardBody>
      </SurfaceCard>
    );
  if (!user) return <Text color="red.500">User not authenticated</Text>;
  if (error) return <Text color="red.500">{error}</Text>;

  return (
    <>
      <SurfaceCard overflow="hidden">
        <Box
          h={{ base: "96px", md: "128px" }}
          bg="gray.900"
          bgImage="radial-gradient(circle at 85% 20%, rgba(170, 255, 3, 0.35), transparent 45%), radial-gradient(circle at 10% 120%, rgba(170, 255, 3, 0.18), transparent 40%)"
        />
        <CardBody px={{ base: 5, md: 8 }} pt={0} pb={6}>
          <Flex
            direction={{ base: "column", md: "row" }}
            gap={{ base: 5, md: 8 }}
            align={{ base: "center", md: "flex-end" }}
            justify="space-between"
          >
            <ProfileSummary
              user={user}
              trainingGoal={profile?.trainingGoal || "Not Set"}
            />
            <ProfileActions
              onEdit={editModal.onOpen}
              onDelete={deleteModal.onOpen}
            />
          </Flex>
        </CardBody>
      </SurfaceCard>

      <EditProfileModal
        isOpen={editModal.isOpen}
        onClose={editModal.onClose}
        user={user}
        onUpdate={updateUser}
      />

      <DeleteAccountModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        onSuccess={() => {
          console.log("Account deleted successfully");
        }}
      />
    </>
  );
};

export default ProfileHeader;
