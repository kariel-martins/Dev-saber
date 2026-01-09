import { InputField } from '@/components/Form/Input';
import { validateResetPassword, type ResetPasswordFormData } from '@/hooks/auth/dtos/schemas';
import { useEffect, useState} from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { resetPasswordMutate } from '@/hooks/auth/mutations/auth.mutation';
import { ArrowLeft, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';

export const ResetPassword = () => {

   const [alert, setAlert] = useState<string | null>();
   const [query] = useSearchParams();
  const navigate = useNavigate();
  const { mutateAsync: resetPasswordHook } = resetPasswordMutate();
  const resetPassword = useForm<ResetPasswordFormData>({
    resolver: zodResolver(validateResetPassword),
    defaultValues: {
      password: "",
      confirmPassword: ""
    },
  });

  useEffect(()=> {
      if (alert) {
       const timer = setTimeout(() => setAlert(null), 5000);
        return () => clearTimeout(timer);
      }
    }, [alert])

  async function handleReset(data: ResetPasswordFormData) {
    try {
      const token = query.get("token") ?? ""
      await resetPasswordHook({token, form: data});
      navigate("/signIn")
      resetPassword.reset();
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
              Redefinir senha
            </CardTitle>
            <CardDescription>A senha deve conter 8 caracteres sendo 1 dele maiúsculo, 1 caracter especial e número</CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...resetPassword}>
              <form
                onSubmit={resetPassword.handleSubmit(handleReset)}
                className="space-y-4"
              >
               <InputField
                  name="password"
                  control={resetPassword.control}
                  label="Senha de Acesso"
                  type="password"
                  placeholder="código secreto"
                  icon={<Lock className="w-5 h-5 text-gray-600" />}
                />
                <InputField
                  name="confirmPassword"
                  control={resetPassword.control}
                  label="Confirmar Senha"
                  type="password"
                  placeholder="repita o código secreto"
                  icon={<Lock className="w-5 h-5 text-gray-600" />}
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