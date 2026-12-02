import AuthCard from "../../../components/auth/AuthCard";
import LoginForm from "../../../components/auth/LoginForm";

function Login() {
  return (
    <AuthCard
      title="ورود به حساب کاربری"
      description="به جامعه بازیکنان سیروانا خوش آمدید"
    >
      <LoginForm />
    </AuthCard>
  );
}

export default Login;
