import { cn } from "@/lib/utils"

type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-paragraph/50 text-sm focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all",
        className
      )}
      {...props}
    />
  )
}

type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>

export function TextArea({ className, ...props }: TextAreaProps) {
  return (
    <textarea
      className={cn(
        "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-paragraph/50 text-sm focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all resize-none",
        className
      )}
      {...props}
    />
  )
}

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: { value: string; label: string }[]
  placeholder?: string
}

export function Select({ className, options, placeholder, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-paragraph text-sm focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all appearance-none",
        className
      )}
      {...props}
    >
      {placeholder && (
        <option value="" className="bg-bg">
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="bg-bg">
          {opt.label}
        </option>
      ))}
    </select>
  )
}
