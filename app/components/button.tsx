import { cn } from "@/lib/utils"
import { ButtonHTMLAttributes } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  fullWidth?: boolean
}

export default function Button({ 
  className, 
  variant = 'primary', 
  fullWidth = false,
  ...props 
}: ButtonProps) {
  return (
    <button 
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50",
        {
          'bg-blue-600  hover:bg-blue-700 shadow-md hover:shadow-lg': variant === 'primary',
          'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700': variant === 'secondary',
          'border-2 border-gray-200 bg-transparent hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800': variant === 'outline',
          'bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800': variant === 'ghost',
          'w-full': fullWidth
        },
        className
      )}
      {...props}
    />
  )
}
