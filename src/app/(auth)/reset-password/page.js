import AuthCard from "../../../components/auth/AuthCard";
import ResetPasswordForm from "../../../components/auth/ResetPasswordForm";

function ResetPasswordPage() {
  return (
    <AuthCard
      title="بازیابی رمز عبور"
      description="رمز عبور جدید خود را وارد کرده و آن را تأیید کنید"
    >
      <ResetPasswordForm />
    </AuthCard>
  );
}

export default ResetPasswordPage;
