import AuthCard from "../../../components/auth/AuthCard";
import RegisterForm from "../../../components/auth/RegisterForm";

function RegisterPage() {
  return (
    <AuthCard
      title="ساخت حساب کاربری"
      description="به جامعه بازیکنان سیروانا بپیوندید"
    >
      <RegisterForm />
    </AuthCard>
  );
}

export default RegisterPage;
