import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import type { PageProps } from "keycloakify/login/pages/PageProps";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default function LoginResetPassword(
  props: PageProps<
    Extract<KcContext, { pageId: "login-reset-password.ftl" }>,
    I18n
  >,
) {
  const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

  const { kcClsx } = getKcClsx({
    doUseDefaultCss,
    classes,
  });

  const { url, realm, auth, messagesPerField } = kcContext;

  const { msg } = i18n;
  const hasUsernameError = messagesPerField.existsError("username");
  const usernameLabel = realm.loginWithEmailAllowed
    ? realm.registrationEmailAsUsername
      ? "email"
      : "usernameOrEmail"
    : "username";

  return (
    <Template
      kcContext={kcContext}
      i18n={i18n}
      doUseDefaultCss={doUseDefaultCss}
      classes={classes}
      displayInfo
      displayMessage={!hasUsernameError}
      infoNode={
        <p id="kc-reset-password-instructions">
          {realm.duplicateEmailsAllowed
            ? msg("emailInstructionUsername")
            : msg("emailInstruction")}
        </p>
      }
      headerNode={msg("emailForgotTitle")}
    >
      <form
        id="kc-reset-password-form"
        className={cn(kcClsx("kcFormClass"), "auth-form")}
        action={url.loginAction}
        method="post"
      >
        <div className={cn(kcClsx("kcFormGroupClass"), "auth-field")}>
          <div className={kcClsx("kcLabelWrapperClass")}>
            <label
              htmlFor="username"
              className={cn(kcClsx("kcLabelClass"), "auth-label")}
            >
              {msg(usernameLabel)}
            </label>
          </div>
          <div className={kcClsx("kcInputWrapperClass")}>
            <Input
              type="text"
              id="username"
              name="username"
              autoComplete="username"
              className={cn(kcClsx("kcInputClass"), "auth-input")}
              defaultValue={auth.attemptedUsername ?? ""}
              aria-invalid={hasUsernameError}
              aria-describedby={
                hasUsernameError
                  ? "input-error-username kc-reset-password-instructions"
                  : "kc-reset-password-instructions"
              }
            />
            {hasUsernameError && (
              <span
                id="input-error-username"
                className={cn(
                  kcClsx("kcInputErrorMessageClass"),
                  "auth-field-error",
                )}
                aria-live="polite"
                dangerouslySetInnerHTML={{
                  __html: kcSanitize(messagesPerField.get("username")),
                }}
              />
            )}
          </div>
        </div>
        <div id="kc-form-buttons" className={kcClsx("kcFormButtonsClass")}>
          <Button className="auth-button auth-button-primary" type="submit">
            {msg("doSubmit")}
          </Button>
        </div>
        <div id="kc-form-options" className="text-center">
          <a href={url.loginUrl} className="auth-link">
            {msg("backToLogin")}
          </a>
        </div>
      </form>
    </Template>
  );
}
