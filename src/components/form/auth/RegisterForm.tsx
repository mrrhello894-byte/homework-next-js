"use client"
import { navigate } from "@/app/action";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form"


interface RegisterRequestType {
 username: string,
  phoneNumber: string,
  address: {
    addressLine1: string ,
    addressLine2: string,
    road: string,
    linkAddress: string
  },
  email: string,
  password: string,
  confirmPassword: string,
  profile: string
}

export default function RegisterForm(){

    const {register ,  // ចាំចាប់យកតម្លៃនៃការបញ្ចូលទិន្នន័យពីអ្នកប្រើប្រាស់
          handleSubmit, // សរសេរ logic ដើម្បីទាញយកព័ត៍មានពីការបញ្ចូលរបស់អ្នកប្រើប្រាស់ដើម្បីអនុវត្តការងារជាមួយ API (side-effect),
          formState:{errors}
    } = useForm({
        defaultValues : {
   username: "istad",
  phoneNumber: "",
  address: {
    addressLine1: "",
    addressLine2: "",
    road: "",
    linkAddress: ""
  },
  email: "",
  password: "myAi2PvFixaiCAf&Rua",
  confirmPassword: "myAi2PvFixaiCAf&Rua",
  profile: "https://i.pinimg.com/736x/23/b5/da/23b5dad5bed7c32e20b2ba6041477795.jpg"

        }
    });

    const onHandleRegisterForm = async (e:RegisterRequestType) => {
        console.log(`Form Register : `, e)
        try{
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type' : 'aplication/json'
                },
                body: JSON.stringify(e)
            })

            if(response.ok){
                const responseData = await response.json()
                console.log(`===> UserRegisterData: `, responseData);
                // redirect(`/login`)
                return responseData;


            }
            if(response){
              redirect('/login')
            }
        } catch (error){
            console.log(error)
        }
    }

  return (

   <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
  <div className="mb-6 space-y-1.5">
    <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">Create an account</h3>
    <p className="text-sm text-zinc-500">Enter your details below to register your account</p>
  </div>

  <form action={navigate} className="space-y-4" onSubmit={handleSubmit(onHandleRegisterForm)} >
    {/* Username */}
    <div className="space-y-2">
      <label
        htmlFor="username"
        className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Username
      </label>
      <input
        id="username"
        type="text"
        placeholder="johndoe"
        className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"

        {... register ("username")}
      />
    </div>

    {/* Phone Number */}
    <div className="space-y-2">
      <label
        htmlFor="phoneNumber"
        className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Phone Number
      </label>
      <input
        id="phoneNumber"
        type="tel"
        placeholder="+1 (555) 000-0000"
        className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
        {... register ("phoneNumber")}
      />
    </div>

    {/* Email */}
    <div className="space-y-2">
      <label
        htmlFor="email"
        className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Email
      </label>
      <input
        id="email"
        type="email"
        placeholder="m@example.com"
        className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
        {... register ("email")}
      />
    </div>

    {/* Password */}
    <div className="space-y-2">
      <label
        htmlFor="password"
        className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Password
      </label>
      <input
        id="password"
        type="password"
        className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
        {... register ("password")}
      />
    </div>

    {/* Confirm Password */}
    <div className="space-y-2">
      <label
        htmlFor="confirmPassword"
        className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Confirm Password
      </label>
      <input
        id="confirmPassword"
        type="password"
        className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
        {... register ("password")}
      />
    </div>

    {/* Submit Button */}
    <button
      type="submit"
      className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50"
    >
      Register
    </button>
  </form>
</div>

  )
}
