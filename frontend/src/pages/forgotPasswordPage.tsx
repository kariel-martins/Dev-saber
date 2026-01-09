import { InputField } from '@/components/Form/Input';
import { validateForgotPassword, type ForgotPasswordFormData } from '@/hooks/auth/dtos/schemas';
import { useEffect, useState} from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { forgotPasswordMutate } from '@/hooks/auth/mutations/auth.mutation';
import { ArrowLeft, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';

export const ForgotPassword = () => {

   const [alert, setAlert] = useState<string | null>();
  const navigate = useNavigate();
  const { mutateAsync: forgotPasswordHook } = forgotPasswordMutate();
  const forgotPassword = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(validateForgotPassword),
    defaultValues: {
      email: "",
    },
  });

  useEffect(()=> {
      if (alert) {
       const timer = setTimeout(() => setAlert(null), 5000);
        return () => clearTimeout(timer);
      }
    }, [alert])

  async function handleForgot(data: ForgotPasswordFormData) {
    try {
      await forgotPasswordHook(data);
      navigate("/await-page")
      forgotPassword.reset();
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
              Esqueci minha senha
            </CardTitle>
            <CardDescription>Envie seu email para confimar seu identidade</CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...forgotPassword}>
              <form
                onSubmit={forgotPassword.handleSubmit(handleForgot)}
                className="space-y-4"
              >
                <InputField
                  name="email"
                  control={forgotPassword.control}
                  label="Email"
                  placeholder="seu email"
                  type="text"
                  icon={<Mail className="w-5 h-5 text-gray-600" />}
                />
                <Button
                  type="submit"
                  className="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold py-3 shadow-md transition-colors"
                >
                  
                  Enviar
                </Button>
              </form>
               <div className="mt-8 space-y-3 text-center text-sm text-gray-500">
              <button
                onClick={()=> navigate(-1)}
                className="m-auto flex justify-center items-center text-blue-400 hover:text-blue-500 hover:underline transition-colors font-medium"
              >
               <ArrowLeft /> <span className="font-semibold pl-2"> Voltar</span>
              </button>
            </div>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
    );
};