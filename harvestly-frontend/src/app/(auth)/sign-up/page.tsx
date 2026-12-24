"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"
import Link from "next/link"
import { ChangeEvent, SyntheticEvent, useState } from "react"
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast"
import { ArrowLeft, ArrowRight, Check, ImagePlus, Lock, Mail, MapPin, MapPinHouse, Phone, Tractor, Upload, User } from "lucide-react"
import AuthShell from "@/components/shared/authShell"


const inputClassName = "h-10 w-full min-w-0 rounded-xl border-stone-200 bg-stone-50/60 px-3.5 pl-10 text-sm text-stone-900 transition-colors placeholder:text-stone-400 focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100 dark:border-stone-200 dark:bg-stone-50 dark:text-stone-900 dark:placeholder:text-stone-400 sm:h-11 sm:text-sm"

const passwordRules = [
    "Minimum 6 characters",
    "At least one uppercase letter (A-Z)",
    "At least one lowercase letter (a-z)",
]

const districts = [
    "Bagerhat", "Bandarban", "Barguna", "Barisal", "Bhola",
    "Bogura", "Brahmanbaria", "Chandpur", "Chapai Nawabganj",
    "Chattogram", "Chuadanga", "Cox's Bazar", "Cumilla",
    "Dhaka", "Dinajpur", "Faridpur", "Feni", "Gaibandha",
    "Gazipur", "Gopalganj", "Habiganj", "Jamalpur",
    "Jashore", "Jhalokati", "Jhenaidah", "Joypurhat",
    "Khagrachhari", "Khulna", "Kishoreganj", "Kurigram",
    "Kushtia", "Lakshmipur", "Lalmonirhat", "Madaripur",
    "Magura", "Manikganj", "Meherpur", "Moulvibazar",
    "Munshiganj", "Mymensingh", "Naogaon", "Narail",
    "Narayanganj", "Narsingdi", "Natore", "Netrokona",
    "Nilphamari", "Noakhali", "Pabna", "Panchagarh",
    "Patuakhali", "Pirojpur", "Rajbari", "Rajshahi",
    "Rangamati", "Rangpur", "Satkhira", "Shariatpur",
    "Sherpur", "Sirajganj", "Sunamganj", "Sylhet",
    "Tangail", "Thakurgaon"
];

export default function SignUpPage() {

    const router = useRouter();

    const [role, setRole] = useState<"user" | "operator">("user");

    const [photo, setPhoto] = useState<File | null>(null);
    const [photoName, setPhotoName] = useState("");

    const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        setPhoto(file ?? null);
        setPhotoName(file ? file.name : "");
    };

    const handleSignUp = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const user: Record<string, string> = {};

        formData.forEach((value, key) => {
            if (key !== "profilePhoto") {
                user[key] = value.toString();
            }
        });

        const imageFile = photo;

        let imageUrl = "";

        // Upload image to ImgBB
        if (imageFile && imageFile.size > 0) {
            try {
                const imageData = new FormData();
                imageData.append("image", imageFile);

                const response = await fetch(
                    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
                    {
                        method: "POST",
                        body: imageData,
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    toast.add({
                        type: "error",
                        description: "Image upload failed!",
                    });
                    return;
                }

                imageUrl = result.data.url;

            } catch {
                toast.add({
                    type: "error",
                    description: "Image upload failed!",
                });
                return;
            }
        }

        // Better Auth signup
        const { data, error } = await authClient.signUp.email({
            name: user.name,
            email: user.email,
            image: imageUrl || "https://static.vecteezy.com/system/resources/previews/073/638/610/non_2x/cute-white-peeking-duck-head-curious-duck-face-vector.jpg",
            password: user.password,

            phone: user.phone,
            district: user.district,
            address: user.address,
            userRole: role,
            ...(role === "operator" && {
                farmName: user.farmName.trim(),
                isVerified: false
            }),
        });

        console.log("data", data);
        console.log("error", error);

        if (error) {
            toast.add({
                type: "error",
                description: error.message ?? "Something went wrong!",
            });
            return;
        }

        toast.add({
            type: "success",
            description: "Your account has been created successfully!",
        });

        router.push("/sign-in");
    };

    const handleGoogleSignUp = async () => {
        const { error } = await authClient.signIn.social({
            provider: "google",
            callbackURL: "/",
        });
        console.log("Check rror", error);
        if (error) {
            toast.add({
                type: "error",
                description: error.message ?? "Something went wrong!",
            })
        }
    };

    return (
        <AuthShell>
            {/* Heading */}
            <div className="mb-6 sm:mb-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] text-emerald-700 uppercase ring-1 ring-emerald-100 sm:gap-2 sm:px-3 sm:text-[10px] sm:tracking-[0.18em]">
                    <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    Get started
                </span>

                <h2 className="mt-3 text-xl leading-tight font-extrabold tracking-tight text-stone-900 sm:mt-4 sm:text-2xl md:text-3xl">
                    Create your account
                </h2>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-stone-500 sm:text-sm">
                   Just a few details to connect with farmers and bring the next harvest closer to home
                </p>
            </div>

            <form onSubmit={handleSignUp}>
                <FieldGroup className="gap-3 sm:gap-4">

                    <Field>
                        <Button
                            onClick={handleGoogleSignUp}
                            variant="outline"
                            type="button"
                            className="h-10 w-full cursor-pointer gap-2 rounded-xl border-stone-200 bg-white px-2 text-xs font-semibold text-stone-700 shadow-sm transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-stone-900 dark:border-stone-200 dark:bg-white dark:text-stone-700 dark:hover:bg-emerald-50 sm:h-11 sm:gap-2.5 sm:text-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
                                <path
                                    d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                                    fill="currentColor"
                                />
                            </svg>
                            Continue with Google
                        </Button>
                    </Field>

                    <FieldSeparator className="*:data-[slot=field-separator-content]:bg-white">
                        <span className="text-[10px] font-medium text-stone-400 sm:text-xs">or continue</span>
                    </FieldSeparator>

                    <Field>
                        <FieldLabel>Choose Account Type</FieldLabel>

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setRole("user")}
                                className={`rounded-xl border p-4 transition-all ${role === "user"
                                    ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                                    : "border-stone-200 hover:border-emerald-300"
                                    }`}
                            >
                                Buyer
                            </button>

                            <button
                                type="button"
                                onClick={() => setRole("operator")}
                                className={`rounded-xl border p-4 transition-all ${role === "operator"
                                    ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                                    : "border-stone-200 hover:border-emerald-300"
                                    }`}
                            >
                                Operator
                            </button>
                        </div>
                    </Field>

                    {role === "operator" && (
                        <Field>
                            <FieldLabel htmlFor="farmName">Farm Name</FieldLabel>
                            <div className="relative min-w-0">
                                <Tractor
                                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400"
                                    aria-hidden="true"
                                />
                                <Input
                                    id="farmName"
                                    name="farmName"
                                    type="text"
                                    placeholder="Enter your farm or agricultural business name"
                                    required
                                    minLength={3}
                                    className={inputClassName}
                                />

                            </div>
                        </Field>
                    )}


                    <Field>
                        <FieldLabel htmlFor="name" className="text-xs font-semibold text-stone-700 sm:text-sm">
                            Full Name
                        </FieldLabel>
                        <div className="relative min-w-0">
                            <User
                                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400"
                                aria-hidden="true"
                            />
                            <Input
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Your full name"
                                minLength={3}
                                required
                                className={inputClassName}
                            />
                        </div>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="email" className="text-xs font-semibold text-stone-700 sm:text-sm">
                            Email
                        </FieldLabel>
                        <div className="relative min-w-0">
                            <Mail
                                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400"
                                aria-hidden="true"
                            />
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                required
                                className={inputClassName}
                            />
                        </div>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="profilePhoto" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-stone-700 sm:gap-2 sm:text-sm">
                            <ImagePlus className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                            Profile Photo
                            <span className="text-[10px] font-normal text-stone-400 sm:text-xs">(optional)</span>
                        </FieldLabel>

                        {photoName ? (
                            <div className="flex min-w-0 items-center gap-2 rounded-xl border-2 border-emerald-300 bg-emerald-50/70 p-2.5 sm:gap-3 sm:p-4">
                                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-emerald-600 shadow-sm sm:size-10">
                                    <Check className="size-4 sm:size-5" aria-hidden="true" />
                                </span>

                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-stone-700 sm:text-sm">Photo selected!</p>
                                    <p className="truncate text-[10px] text-stone-500 sm:text-xs">{photoName}</p>
                                </div>

                                <label
                                    htmlFor="profilePhoto"
                                    className="shrink-0 cursor-pointer rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 sm:px-3 sm:text-xs"
                                >
                                    Change
                                </label>

                                <input
                                    id="profilePhoto"
                                    type="file"
                                    name="profilePhoto"
                                    accept="image/*"
                                    className="sr-only"
                                    onChange={handlePhotoChange}
                                />
                            </div>
                        ) : (
                            <label
                                htmlFor="profilePhoto"
                                className="group flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/40 p-3 transition-colors hover:border-emerald-300 hover:bg-emerald-50/70 focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-100 sm:gap-3 sm:p-4"
                            >
                                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-emerald-600 shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 sm:size-10">
                                    <Upload className="size-4 sm:size-5" aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-xs leading-snug font-semibold text-stone-700 sm:text-sm">Click to upload a photo</span>
                                </span>

                                <input
                                    id="profilePhoto"
                                    type="file"
                                    name="profilePhoto"
                                    accept="image/*"
                                    className="sr-only"
                                    onChange={handlePhotoChange}
                                />
                            </label>
                        )}

                        <FieldDescription className="mt-1.5 text-[10px] text-stone-500 sm:mt-2 sm:text-xs">
                            PNG or JPG · optional
                        </FieldDescription>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                        <div className="relative min-w-0">
                            <Phone
                                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400"
                                aria-hidden="true"
                            />
                            <Input
                                id="phone"
                                type="tel"
                                name="phone"
                                placeholder="01XXXXXXXXX"
                                required
                                pattern="01[1-9][0-9]{8}"
                                minLength={11}
                                maxLength={11}
                                className={inputClassName}
                            />
                        </div>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="district">District</FieldLabel>
                        <div className="relative min-w-0">
                            <MapPin
                                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400"
                                aria-hidden="true"
                            />
                            <select
                                id="district"
                                name="district"
                                required
                                defaultValue=""
                                className={`${inputClassName} pl-10 border border-stone-200`}
                            >
                                <option value="" disabled>Select your district</option>
                                {districts.map((district) => (
                                    <option key={district} value={district}>
                                        {district}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="address">Address</FieldLabel>
                        <div className="relative min-w-0">
                            <MapPinHouse
                                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400"
                                aria-hidden="true"
                            />
                            <Input
                                id="address"
                                name="address"
                                placeholder="Enter your full address"
                                required
                                className={inputClassName}
                            />
                        </div>
                    </Field>


                    <Field>
                        <FieldLabel htmlFor="password" className="text-xs font-semibold text-stone-700 sm:text-sm">
                            Password
                        </FieldLabel>
                        <div className="relative min-w-0">
                            <Lock
                                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400"
                                aria-hidden="true"
                            />
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                placeholder="Create a strong password"
                                required
                                minLength={6}
                                pattern="(?=.*[A-Z])(?=.*[a-z]).{6,}"
                                className={inputClassName}
                            />
                        </div>

                        <div className="mt-1.5 grid gap-1.5 sm:mt-2">
                            {passwordRules.map((rule) => (
                                <span key={rule} className="flex items-start gap-1.5 text-[10px] leading-relaxed text-stone-500 sm:gap-2 sm:text-xs">
                                    <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                                    <span>{rule}</span>
                                </span>
                            ))}
                        </div>
                    </Field>

                    <Field className="pt-1">
                        <Button
                            type="submit"
                            className="h-10 w-full cursor-pointer gap-2 rounded-xl bg-emerald-600 px-3 text-xs font-bold text-white shadow-lg shadow-emerald-600/25 transition-all duration-200 hover:bg-emerald-700 hover:shadow-emerald-500/30 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:h-11 sm:text-sm"
                        >
                            Create account
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Button>

                        <FieldDescription className="text-center text-xs leading-relaxed text-stone-500 sm:text-sm">
                            Already have an account?{" "}
                            <Link href="/sign-in" className="font-semibold text-emerald-600 underline-offset-4 hover:text-emerald-700 hover:underline">
                                Sign in
                            </Link>
                        </FieldDescription>
                    </Field>
                </FieldGroup>
            </form>

            <div className="mt-6 text-center sm:mt-8">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-[10px] font-medium text-stone-400 transition-colors hover:text-emerald-600 sm:text-xs"
                >
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    Back to homepage
                </Link>
            </div>
        </AuthShell>
    )
}
