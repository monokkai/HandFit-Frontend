"use client";

import {
  Spinner,
  Text,
  CardBody,
  Stack,
  useDisclosure,
} from "@chakra-ui/react";
import { useAuth } from "@/features/auth/context/AuthProvider";
import useUserProfile from "../../hooks/useUserProfile";
import ProfileCard from "../ProfileCard";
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
    return <Spinner size="xl" color="blue.400" />;
  if (!user) return <Text color="red.500">User not authenticated</Text>;
  if (error) return <Text color="red.500">{error}</Text>;

  return (
    <>
      <ProfileCard>
        <CardBody>
          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={{ base: 6, md: 10 }}
            align="center"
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
          </Stack>
        </CardBody>
      </ProfileCard>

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
