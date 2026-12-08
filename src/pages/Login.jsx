import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { FcGoogle } from 'react-icons/fc'
import { GiRobotGolem } from 'react-icons/gi'
import { Loader2, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '@/lib/firebase'
import { login } from '@/features/auth'
import useUserStore from '@/store/userStore'

const chips = [
  { icon: Sparkles, label: 'Agents' },
  { icon: Workflow, label: 'Workflows' },
  { icon: ShieldCheck, label: 'Secure' }
]

function useStars(count = 70) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() > 0.9 ? 2.5 : Math.random() > 0.6 ? 1.5 : 1,
        o: 0.25 + Math.random() * 0.5,
        d: 3 + Math.random() * 5,
        delay: Math.random() * 5
      })),
    [count]
  )
}

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const stars = useStars()
  const setUser = useUserStore((state) => state.setUser)

  const handleGoogleLogin = async () => {
    setError('')
    setLoading(true)
    try {
      const result = await signInWithPopup(auth, googleProvider)
      const token = await result.user.getIdToken()
      const user = await login(token)
      setUser(user?.user)
    } catch (err) {
      console.log(err)
      if (err?.code !== 'auth/popup-closed-by-user') {
        setError('Sign-in failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className='relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 text-foreground'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0'>
        {/* stars */}
        {stars.map((s) => (
          <span
            key={s.id}
            className='animate-twinkle absolute rounded-full bg-white'
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              '--o': s.o,
              '--d': `${s.d}s`,
              animationDelay: `${s.delay}s`
            }}
          />
        ))}

        {/* light leak, top-right (Echo) */}
        <div className='animate-beam-drift absolute -right-24 -top-56 h-[900px] w-[420px] origin-top rotate-[38deg] bg-gradient-to-b from-glow-pearl/70 via-glow-violet/25 to-transparent blur-3xl' />
        <div className='absolute -right-40 -top-40 size-[420px] rounded-full bg-glow-violet/25 blur-[110px]' />

        {/* planet horizon, bottom (Ombrion) */}
        <div className='animate-horizon-pulse absolute left-1/2 top-[calc(100%-150px)] aspect-square w-[170vw] max-w-[2400px] -translate-x-1/2 rounded-full border-t border-glow-blue/50 bg-[radial-gradient(ellipse_at_top,oklch(0.3_0.1_265/45%),oklch(0.155_0.016_268)_55%)] shadow-[inset_0_30px_90px_-10px_oklch(0.6_0.2_260/45%),0_-20px_120px_oklch(0.6_0.2_260/25%)]' />

        {/* edge fade so the card area stays calm */}
        <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.155_0.016_268/60%)_0%,transparent_55%)]' />
      </div>

      {/* ── Content ──────────────────────────────────────────── */}
      <div className='animate-rise-in relative z-10 flex w-full max-w-[440px] flex-col items-center'>
        {/* Orb logo */}
        <div className='relative mb-8'>
          <div className='absolute inset-0 -z-10 rounded-full bg-primary/40 blur-2xl' />
          <div className='grid size-16 place-items-center rounded-full bg-gradient-to-br from-glow-violet via-primary to-glow-blue shadow-[inset_0_1px_1px_oklch(1_0_0/45%),0_8px_30px_-6px_oklch(0.64_0.2_285/70%)]'>
            <GiRobotGolem
              size={30}
              className='text-white drop-shadow'
            />
          </div>
        </div>

        {/* Two-tone heading */}
        <div className='mb-10 text-center'>
          <p className='mb-3 text-sm text-muted-foreground'>
            Welcome to AI Automate
          </p>
          <h1 className='text-balance text-[2.75rem] font-light leading-[1.08] tracking-tight sm:text-5xl'>
            Sign in to <span className='text-aurora font-normal'>continue</span>
            <br />
            <span className='text-fade'>Your agents are waiting</span>
          </h1>
        </div>

        {/* Glow card */}
        <section className='glow-border surface-glass w-full rounded-3xl p-3'>
          <Button
            onClick={handleGoogleLogin}
            disabled={loading}
            className='h-14 w-full gap-3 rounded-2xl border border-white/10 bg-white/[0.06] text-[15px] font-normal text-foreground transition-all hover:bg-white/[0.1] active:scale-[0.99] disabled:opacity-70'>
            {loading ? (
              <Loader2 className='size-5 animate-spin' />
            ) : (
              <FcGoogle className='size-5' />
            )}
            {loading ? 'Waiting for Google…' : 'Continue with Google'}
          </Button>

          {error && (
            <p
              role='alert'
              className='mx-1 mt-3 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-center text-xs text-destructive'>
              {error}
            </p>
          )}

          <p className='px-4 pb-3 pt-5 text-center text-xs leading-relaxed text-muted-foreground'>
            By continuing, you agree to our{' '}
            <a
              href='/terms'
              className='text-foreground/80 transition-colors hover:text-primary'>
              Terms of Service
            </a>{' '}
            and{' '}
            <a
              href='/privacy'
              className='text-foreground/80 transition-colors hover:text-primary'>
              Privacy Policy
            </a>
            .
          </p>
        </section>

        {/* Suggestion-style chips (Ombrion) */}
        <ul className='mt-6 flex flex-wrap items-center justify-center gap-2'>
          {chips.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className='flex items-center gap-1.5 rounded-xl border border-border bg-card/60 px-3 py-2 text-xs text-foreground/80 backdrop-blur'>
              <Icon className='size-3.5 text-primary' />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <footer className='absolute bottom-5 z-10 text-center text-[11px] text-muted-foreground/60'>
        © {new Date().getFullYear()} AI Automate. All rights reserved.
      </footer>
    </main>
  )
}
