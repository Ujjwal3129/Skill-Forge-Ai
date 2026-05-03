import { useState, ChangeEvent, FormEvent, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  Ripple,
  AuthTabs,
  TechOrbitDisplay,
} from '@/components/ui/modern-animated-sign-in';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

type FormData = {
  email: string;
  password: string;
  confirmPassword: string;
};

interface OrbitIcon {
  component: () => ReactNode;
  className: string;
  duration?: number;
  delay?: number;
  radius?: number;
  path?: boolean;
  reverse?: boolean;
}

const iconsArray: OrbitIcon[] = [
  {
    component: () => (
      <img width={100} height={100} src='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' alt='HTML5' />
    ),
    className: 'size-[30px] border-none bg-transparent',
    duration: 20, delay: 20, radius: 100, path: false, reverse: false,
  },
  {
    component: () => (
      <img width={100} height={100} src='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' alt='CSS3' />
    ),
    className: 'size-[30px] border-none bg-transparent',
    duration: 20, delay: 10, radius: 100, path: false, reverse: false,
  },
  {
    component: () => (
      <img width={100} height={100} src='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' alt='TypeScript' />
    ),
    className: 'size-[50px] border-none bg-transparent',
    radius: 210, duration: 20, path: false, reverse: false,
  },
  {
    component: () => (
      <img width={100} height={100} src='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' alt='JavaScript' />
    ),
    className: 'size-[50px] border-none bg-transparent',
    radius: 210, duration: 20, delay: 20, path: false, reverse: false,
  },
  {
    component: () => (
      <img width={100} height={100} src='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' alt='TailwindCSS' />
    ),
    className: 'size-[30px] border-none bg-transparent',
    duration: 20, delay: 20, radius: 150, path: false, reverse: true,
  },
  {
    component: () => (
      <img width={100} height={100} src='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' alt='React' />
    ),
    className: 'size-[50px] border-none bg-transparent',
    radius: 270, duration: 20, path: false, reverse: true,
  },
  {
    component: () => (
      <img width={100} height={100} src='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' alt='Git' />
    ),
    className: 'size-[50px] border-none bg-transparent',
    radius: 320, duration: 20, delay: 20, path: false, reverse: false,
  },
];

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const goToLogin = (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    event.preventDefault();
    navigate('/login');
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>,
    name: keyof FormData
  ) => {
    const value = event.target.value;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match!");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    try {
      await signup(formData.email, formData.password);
      toast.success("Account created successfully!");
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.message || "Failed to create account");
    }
  };

  const formFields = {
    header: 'Create Account',
    subHeader: 'Start your journey to success',
    fields: [
      {
        label: 'Email',
        required: true,
        type: 'email' as const,
        placeholder: 'you@example.com',
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          handleInputChange(event, 'email'),
      },
      {
        label: 'Password',
        required: true,
        type: 'password' as const,
        placeholder: '••••••••',
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          handleInputChange(event, 'password'),
      },
      {
        label: 'Confirm Password',
        required: true,
        type: 'password' as const,
        placeholder: '••••••••',
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          handleInputChange(event, 'confirmPassword'),
      },
    ],
    submitButton: 'Sign up',
    textVariantButton: "Already have an account? Sign in",
  };

  return (
    <div className='min-h-screen bg-background relative overflow-hidden'>
      {/* Back button */}
      <div className='absolute top-6 left-6 z-50'>
        <Button 
          variant='ghost' 
          onClick={() => navigate('/')}
          className='gap-2 text-muted-foreground hover:text-foreground'
        >
          <ArrowLeft className='w-4 h-4' />
          Back Home
        </Button>
      </div>

      <section className='flex max-lg:justify-center'>
        {/* Left Side */}
        <span className='flex flex-col justify-center w-1/2 max-lg:hidden relative'>
          <Ripple mainCircleSize={100} />
          <TechOrbitDisplay iconsArray={iconsArray} text="SkillForge AI" />
        </span>

        {/* Right Side */}
        <span className='w-1/2 h-[100dvh] flex flex-col justify-center items-center max-lg:w-full max-lg:px-[10%] relative z-10'>
          <AuthTabs
            formFields={formFields}
            goTo={goToLogin}
            handleSubmit={handleSubmit}
          />
        </span>
      </section>
    </div>
  );
}
