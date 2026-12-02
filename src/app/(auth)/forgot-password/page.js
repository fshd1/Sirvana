import AuthCard from "../../../components/auth/AuthCard";
import ForgotPasswordForm from "../../../components/auth/ForgotPasswordForm";

function ForgotPasswordPage() {
  return (
    <AuthCard
      title="فراموشی رمز عبور"
      description="برای بازیابی رمز عبور، ایمیل حساب کاربری خود را وارد کنید"
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}

export default ForgotPasswordPage;
