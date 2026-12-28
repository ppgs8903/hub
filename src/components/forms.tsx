import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm as useTanStackForm } from '@tanstack/react-form'
import { z } from 'zod'
import { Button } from './ui/button'
import { Card } from './ui/card'

const inputCls =
  'w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/40'

// React Hook Form + Zod: subscribe form (static site — local validation only, nothing is sent)
const subscribeSchema = z.object({ email: z.string().email('Enter a valid email address') })
export function SubscribeForm() {
  const [done, setDone] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof subscribeSchema>>({ resolver: zodResolver(subscribeSchema) })
  return (
    <Card className="rounded-2xl bg-surface p-6 shadow-none">
      <h2 className="font-semibold">Subscribe for new posts</h2>
      <p className="mt-1 text-sm text-slate">Static site demo — validated locally, no data is sent or stored.</p>
      {done ? (
        <p className="mt-4 text-sm font-medium text-brand-teal">Thanks — noted locally.</p>
      ) : (
        <form className="mt-4 flex flex-wrap gap-2" onSubmit={handleSubmit(() => setDone(true))} noValidate>
          <label htmlFor="subscribe-email" className="sr-only">
            Email address
          </label>
          <input
            id="subscribe-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={`${inputCls} min-w-56 flex-1`}
            {...register('email')}
          />
          <Button type="submit">Subscribe</Button>
          {errors.email && (
            <p role="alert" className="w-full text-sm text-red-600">
              {errors.email.message}
            </p>
          )}
        </form>
      )}
    </Card>
  )
}

// TanStack Form + Zod: small feedback form (local only)
const feedbackSchema = z.object({ message: z.string().min(3, 'At least 3 characters') })
export function FeedbackForm() {
  const [done, setDone] = useState(false)
  const form = useTanStackForm({
    defaultValues: { message: '' },
    validators: { onSubmit: feedbackSchema },
    onSubmit: () => setDone(true),
  })
  return (
    <Card className="rounded-2xl bg-surface p-6 shadow-none">
      <h2 className="font-semibold">Feedback</h2>
      <p className="mt-1 text-sm text-slate">TanStack Form + Zod demo — local only.</p>
      {done ? (
        <p className="mt-4 text-sm font-medium text-brand-teal">Received locally. Thank you!</p>
      ) : (
        <form
          className="mt-4 space-y-2"
          onSubmit={(e) => {
            e.preventDefault()
            void form.handleSubmit()
          }}
        >
          <form.Field name="message">
            {(field) => (
              <>
                <label htmlFor="feedback-message" className="sr-only">
                  Your feedback
                </label>
                <input
                  id="feedback-message"
                  className={inputCls}
                  placeholder="Your feedback"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
                {field.state.meta.errors.length > 0 && (
                  <p role="alert" className="text-sm text-red-600">
                    {String(
                      (field.state.meta.errors[0] as { message?: string })?.message ?? field.state.meta.errors[0],
                    )}
                  </p>
                )}
              </>
            )}
          </form.Field>
          <Button type="submit" variant="secondary">
            Send feedback
          </Button>
        </form>
      )}
    </Card>
  )
}
