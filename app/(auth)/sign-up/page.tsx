'use client'
import { AuthForm } from "@/components/auth/auth-form"
import { authClient } from "@/lib/auth-client"
import { toast } from "@/components/ui/toast"
import { useRouter } from 'next/navigation'



export default function SignUpPage() {
  const router=useRouter()
    const handleSignUp=async(payload: Record<string, FormDataEntryValue>)=>{
      const { data, error } = await authClient.signUp.email({
        email: payload.email as string,
        password: payload.password as string,
        name: payload.name as string,
        userRole: payload.role === "recruiter" ? "recruiter" : "seeker",
        callbackURL: "/",
      })
      if(error){
        toast.add({
          title: "Sign up failed",
          description: error.message ?? "Something went wrong. Please try again.",
        })
         console.log("Error code:", error.code);
  console.log("Error message:", error.message);
  console.log("Full error:", error);
        return
      }
      console.log(data)
      router.push('/')
    }
  return <AuthForm mode="sign-up" onSubmit={handleSignUp} />
}
