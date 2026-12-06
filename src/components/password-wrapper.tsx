import { useIsPasswordRevealed } from "keycloakify/tools/useIsPasswordRevealed";
import { EyeClosedIcon, EyeIcon } from "lucide-react";
import type { JSX } from "react";

import type { I18n } from "@/login/i18n";

import { Button } from "./ui/button";

export function PasswordWrapper(props: {
  i18n: I18n;
  passwordInputId: string;
  children: JSX.Element;
}) {
  const { i18n, passwordInputId, children } = props;
  const { msgStr } = i18n;
  const { isPasswordRevealed, toggleIsPasswordRevealed } =
    useIsPasswordRevealed({
      passwordInputId,
    });

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
      {children}
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="auth-password-toggle size-11 text-muted-foreground"
        aria-label={msgStr(
          isPasswordRevealed ? "hidePassword" : "showPassword",
        )}
        aria-controls={passwordInputId}
        onClick={toggleIsPasswordRevealed}
      >
        {isPasswordRevealed ? (
          <EyeClosedIcon aria-hidden="true" />
        ) : (
          <EyeIcon aria-hidden="true" />
        )}
      </Button>
    </div>
  );
}
