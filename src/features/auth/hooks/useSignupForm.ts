import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthProvider";
import { useSignupStore } from "../store/signupStore";
import { registerUser } from "../api/authApi";

type SignupErrors = ReturnType<typeof useSignupStore.getState>["errors"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (username: string, email: string, password: string) => {
  const errors: SignupErrors = {};

  if (!username || username.length < 3)
    errors.username = "Username must be at least 3 characters";
  if (!email || !EMAIL_REGEX.test(email))
    errors.email = "Please enter a valid email address";
  if (!password || password.length < 6)
    errors.password = "Password must be at least 6 characters";

  return errors;
};

const toFieldErrors = (serverErrors: Record<string, unknown>) => {
  const errors: SignupErrors = {};
  Object.entries(serverErrors).forEach(([field, messages]) => {
    if (Array.isArray(messages))
      errors[field as keyof SignupErrors] = messages[0];
  });
  return errors;
};

export function useSignupForm() {
  const { checkAuth } = useAuth();
  const router = useRouter();
  const store = useSignupStore();
  const {
    username,
    email,
    password,
    errors,
    isSubmitting,
    setFormData,
    setErrors,
    setIsSubmitting,
  } = store;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = event.target;
    setFormData({ [id]: value });
    if (errors[id as keyof SignupErrors])
      setErrors({ ...errors, [id]: undefined });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(username, email, password);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0 || isSubmitting) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      const { ok, data } = await registerUser({ username, email, password });

      if (!ok) {
        if (data.errors) {
          setErrors(toFieldErrors(data.errors));
        } else throw new Error(data.message || "Registration failed");
        return;
      }

      await checkAuth();
      router.push("/");
      router.refresh();
    } catch (error) {
      setErrors({
        username:
          error instanceof Error ? error.message : "Registration failed",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return { ...store, handleChange, handleSubmit };
}
