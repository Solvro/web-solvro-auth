import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { useState } from "react";

import { PasswordWrapper } from "@/components/password-wrapper";
import { SocialProviders } from "@/components/social-providers";

import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default function Login(
  props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>,
) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
  const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });

  const {
    social,
    realm,
    url,
    usernameHidden,
    login,
    auth,
    registrationDisabled,
    messagesPerField,
  } = kcContext;
  const { msg } = i18n;

  const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);

  const hasCredentialError = messagesPerField.existsError(
    "username",
    "password",
  );
  const credentialErrorId = hasCredentialError ? "input-error" : undefined;
  const credentialError = hasCredentialError && (
    <div
      id={credentialErrorId}
      className="auth-field-error"
      aria-live="polite"
      dangerouslySetInnerHTML={{
        __html: kcSanitize(
          messagesPerField.getFirstError("username", "password"),
        ),
      }}
    />
  );
  const showRememberMe = realm.rememberMe && !usernameHidden;

  return (
    <Template
      kcContext={kcContext}
      i18n={i18n}
      doUseDefaultCss={doUseDefaultCss}
      classes={classes}
      displayMessage={!hasCredentialError}
      headerNode={msg("loginAccountTitle")}
      displayInfo={
        realm.password && realm.registrationAllowed && !registrationDisabled
      }
      infoNode={
        <p
          id="kc-registration"
          className="text-center text-sm text-muted-foreground"
        >
          {msg("noAccount")}{" "}
          <a href={url.registrationUrl} className="auth-link">
            {msg("doRegister")}
          </a>
        </p>
      }
      socialProvidersNode={
        realm.password && (
          <SocialProviders providers={social?.providers} msg={msg} />
        )
      }
    >
      {realm.password && (
        <div id="kc-form">
          <div id="kc-form-wrapper">
            <form
              id="kc-form-login"
              onSubmit={() => setIsLoginButtonDisabled(true)}
              action={url.loginAction}
              method="post"
              className="auth-form"
            >
              {!usernameHidden && (
                <div className="auth-field">
                  <Label htmlFor="username" className="auth-label">
                    {!realm.loginWithEmailAllowed
                      ? msg("username")
                      : !realm.registrationEmailAsUsername
                        ? msg("usernameOrEmail")
                        : msg("email")}
                  </Label>
                  <Input
                    id="username"
                    className="auth-input"
                    name="username"
                    defaultValue={login.username ?? ""}
                    type="text"
                    placeholder={
                      realm.loginWithEmailAllowed
                        ? "elo.żelo@solvro.pl"
                        : undefined
                    }
                    autoFocus
                    autoComplete="username"
                    aria-invalid={hasCredentialError}
                    aria-describedby={credentialErrorId}
                  />
                  {credentialError}
                </div>
              )}

              <div className="auth-field">
                <Label htmlFor="password" className="auth-label">
                  {msg("password")}
                </Label>
                <PasswordWrapper i18n={i18n} passwordInputId="password">
                  <Input
                    id="password"
                    className="auth-input"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    aria-invalid={hasCredentialError}
                    aria-describedby={credentialErrorId}
                  />
                </PasswordWrapper>
                {usernameHidden && credentialError}
              </div>

              {(showRememberMe || realm.resetPasswordAllowed) && (
                <div className="flex flex-wrap items-center justify-between gap-x-4 text-sm">
                  {showRememberMe && (
                    <div className="flex min-w-0 items-center gap-2">
                      <Checkbox
                        id="rememberMe"
                        name="rememberMe"
                        className="auth-checkbox"
                        defaultChecked={!!login.rememberMe}
                      />
                      <Label
                        htmlFor="rememberMe"
                        className="inline-flex min-h-11 cursor-pointer items-center leading-normal"
                      >
                        {msg("rememberMe")}
                      </Label>
                    </div>
                  )}
                  {realm.resetPasswordAllowed && (
                    <a
                      href={url.loginResetCredentialsUrl}
                      className="auth-link ml-auto flex min-h-11 items-center"
                    >
                      {msg("doForgotPassword")}
                    </a>
                  )}
                </div>
              )}

              <div id="kc-form-buttons" className={kcClsx("kcFormGroupClass")}>
                <input
                  type="hidden"
                  id="id-hidden-input"
                  name="credentialId"
                  value={auth.selectedCredential}
                />
                <Button
                  disabled={isLoginButtonDisabled}
                  type="submit"
                  className="auth-button auth-button-primary"
                >
                  {msg("doLogIn")}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Template>
  );
}
