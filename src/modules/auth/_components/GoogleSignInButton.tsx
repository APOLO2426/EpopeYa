import { LoaderCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GoogleIcon } from "./GoogleIcon"

type GoogleSignInButtonProps = {
  onClick: () => void
  isPending: boolean
}

export function GoogleSignInButton({
  onClick,
  isPending,
}: GoogleSignInButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="h-12 w-full gap-3 text-base"
      onClick={onClick}
      disabled={isPending}
    >
      {isPending ? (
        <LoaderCircle className="animate-spin" />
      ) : (
        <GoogleIcon className="size-5" />
      )}
      Continuar con Google
    </Button>
  )
}
