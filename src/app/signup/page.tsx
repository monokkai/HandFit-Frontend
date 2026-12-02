import AuthPageContainer from "@/features/auth/components/AuthPageContainer";
import SignupForm from "@/features/auth/components/SignupForm";

export default function Page() {
  return (
    <AuthPageContainer>
      <SignupForm />
    </AuthPageContainer>
  );
}
