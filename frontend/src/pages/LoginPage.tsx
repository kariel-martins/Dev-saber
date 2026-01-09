import { InputField } from '@/components/Form/Input';
import { validateSignIn, type SignInFormData } from '@/hooks/auth/dtos/schemas';
import { useEffect, useState} from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link, useNavigate } from 'react-router-dom';
import { signInMutate } from '@/hooks/auth/mutations/auth.mutation';
import { Lock, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { useAuth } from '@/contexts/authContext';

export const LoginPage = () => {

   const [alert, setAlert] = useState<string | null>();
  const navigate = useNavigate();
  const { login } = useAuth()
  const { mutateAsync: SignInHook } = signInMutate();
  const signIn = useForm<SignInFormData>({
    resolver: zodResolver(validateSignIn),
    defaultValues: {
      email: "",
      password: ""
    },
  });

  useEffect(()=> {
      if (alert) {
       const timer = setTimeout(() => setAlert(null), 5000);
        return () => clearTimeout(timer);
      }
    }, [alert])

  async function handleSignIn(data: SignInFormData) {
    try {
      const user = await SignInHook(data);
      login(user)
      navigate("/");
      signIn.reset();
    } catch (error: any) {
      const data = error.response.data as { errors: { default: string } };
      if (data.errors) {
        setAlert(data.errors.default);
      }
    }
  }
   
    return (
       <div>
      {alert && (
        <div className="absolute w-screen mb-4 p-3 text-sm text-yellow-800 bg-yellow-100 border border-yellow-300 rounded-md text-center animate-fade-in">
          {alert}
        </div>
      )}
      <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
        <Card className="w-full max-w-md shadow-xl border border-gray-200">
          <CardHeader className="text-center space-y-2">
            <div className="text-3xl font-bold text-blue-400">
             **poll app**
            </div>
            <CardTitle className="text-2xl text-gray-800">
              Entrar
            </CardTitle>
          </CardHeader>

          <CardContent>
            <Form {...signIn}>
              <form
                onSubmit={signIn.handleSubmit(handleSignIn)}
                className="space-y-4"
              >
                <InputField
                  name="email"
                  control={signIn.control}
                  label="Email"
                  placeholder="seu email"
                  type="text"
                  icon={<Mail className="w-5 h-5 text-gray-600" />}
                />
                <InputField
                  name="password"
                  control={signIn.control}
                  label="Senha de Acesso"
                  type="password"
                  placeholder="código secreto"
                  icon={<Lock className="w-5 h-5 text-gray-600" />}
                />
                <Button
                  type="submit"
                  className="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold py-3 shadow-md transition-colors"
                >
                  Entrar
                </Button>
              </form>
            </Form>

            <div className="mt-8 space-y-3 text-center text-sm text-gray-500">
              <Link
                to="/signUp"
                className="text-blue-400 hover:text-blue-500 hover:underline block transition-colors font-medium"
              >
                Ainda não possui conta?{" "}
                <span className="font-semibold">Criar conta</span>
              </Link>
              <Link
                to="/forgot-password"
                className="text-blue-400 hover:text-blue-500 hover:underline block transition-colors font-medium"
              >
                <span className="font-semibold">Esqueci minha senha</span>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    );
};