import { redirect } from "next/navigation";
import { auth } from "../../../../auth";

import AuthCard from "../../../components/auth/AuthCard";
import LoginForm from "../../../components/auth/LoginForm";

async function Login() {
  const session = await auth();

  if (session?.user?.id) {
    redirect("/profile");
  }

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
