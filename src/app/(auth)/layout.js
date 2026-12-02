import AuthBackground from "../../components/auth/AuthBackground";
import AuthFeatures from "../../components/auth/AuthFeatures";
import AuthHeader from "../../components/auth/AuthHeader";
import Container from "../../components/ui/Container";

function AuthLayout({ children }) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <AuthBackground />

      <AuthHeader />

      <main className="relative z-10 flex flex-1">
        <Container
          className="grid grid-cols-1
          lg:grid-cols-[1.1fr_1fr]
          gap-8 xl:gap-12
          pt-32 pb-8
          md:pt-48
          lg:py-12"
        >
          <div className="flex w-full min-w-0 items-center justify-center">
            {children}
          </div>

          <div className="hidden lg:flex min-w-0 items-end justify-center pb-6">
            <AuthFeatures />
          </div>
        </Container>
      </main>
    </div>
  );
}

export default AuthLayout;
