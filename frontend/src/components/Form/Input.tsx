import type { Control, FieldValues, Path } from "react-hook-form"
import type { ReactNode } from "react";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components//ui/form";
import { Input } from "@/components/ui/input";

interface InputFieldProps<T extends FieldValues> {
    name: Path<T>,
    control: Control<T>,
    label: string,
    type?: string,
    placeholder?: string,
    required?: boolean,
    icon: ReactNode
}

export function InputField<T extends FieldValues>({
    name, control, label, type = "text", placeholder, required = true, icon,
}: InputFieldProps<T>) {
  return (
    <FormField
      name={name}
      control={control}
      render={({ field }) => (
        <FormItem className="space-y-2">
          <FormLabel className="text-foreground">{label}</FormLabel>
          <FormControl>
            <div className="relative">
              {icon && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {icon}
                </div>
              )}
              <Input
                {...field}
                type={type}
                placeholder={placeholder}
               className="appearance-none block w-full px-10 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 
                                    text-black focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                required={required}
              />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
