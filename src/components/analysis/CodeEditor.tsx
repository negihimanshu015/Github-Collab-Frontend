import { TextareaHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/helpers'

export interface CodeEditorProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  language?: string
}

const CodeEditor = forwardRef<HTMLTextAreaElement, CodeEditorProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    )
  }
)
CodeEditor.displayName = 'CodeEditor'

export default CodeEditor

