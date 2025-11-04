import { SignIn } from "@clerk/nextjs";

export default function SigninPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-purple-50 to-purple-100">
      <div>
        <SignIn />
      </div>
    </div>
  );
}
