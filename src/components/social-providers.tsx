import { kcSanitize } from "keycloakify/lib/kcSanitize";

import type { I18nMessage } from "@/login/i18n";

import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

interface SocialProvidersProps {
  providers?: Array<{
    alias: string;
    loginUrl: string;
    displayName: string;
    iconClasses?: string;
  }>;
  msg: I18nMessage;
}

export function SocialProviders({ providers, msg }: SocialProvidersProps) {
  if (!providers?.length) {
    return null;
  }

  return (
    <div id="kc-social-providers" className="space-y-3">
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Separator className="w-auto flex-1" aria-hidden="true" />
        <span>{msg("identity-provider-login-label")}</span>
        <Separator className="w-auto flex-1" aria-hidden="true" />
      </div>
      <ul className="grid list-none gap-2">
        {providers.map((provider) => (
          <li key={provider.alias} className="min-w-0">
            <Button
              asChild
              variant="outline"
              className="auth-button auth-button-secondary"
            >
              <a id={`social-${provider.alias}`} href={provider.loginUrl}>
                {provider.iconClasses && (
                  <i className={provider.iconClasses} aria-hidden="true" />
                )}
                <span
                  className="min-w-0 whitespace-normal [overflow-wrap:anywhere]"
                  dangerouslySetInnerHTML={{
                    __html: kcSanitize(provider.displayName),
                  }}
                />
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
