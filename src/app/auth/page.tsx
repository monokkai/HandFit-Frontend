import AuthPageContainer from "@/features/auth/components/AuthPageContainer";
import LoginForm from "@/features/auth/components/LoginForm";

export default function Page() {
  return (
    <AuthPageContainer color="black">
      <LoginForm />
    </AuthPageContainer>
  );
}
