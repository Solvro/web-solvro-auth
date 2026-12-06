import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { UserProfileFormFieldsProps } from "keycloakify/login/UserProfileFormFieldsProps";
import { type KcClsx, getKcClsx } from "keycloakify/login/lib/kcClsx";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { JSX } from "keycloakify/tools/JSX";
import type { LazyOrNot } from "keycloakify/tools/LazyOrNot";
import { useLayoutEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

type RegisterProps = PageProps<
  Extract<KcContext, { pageId: "register.ftl" }>,
  I18n
> & {
  UserProfileFormFields: LazyOrNot<
    (props: UserProfileFormFieldsProps) => JSX.Element
  >;
  doMakeUserConfirmPassword: boolean;
};

export default function Register(props: RegisterProps) {
  const {
    kcContext,
    i18n,
    doUseDefaultCss,
    Template,
    classes,
    UserProfileFormFields,
    doMakeUserConfirmPassword,
  } = props;

  const { kcClsx } = getKcClsx({
    doUseDefaultCss,
    classes,
  });

  const {
    messageHeader,
    url,
    messagesPerField,
    recaptchaRequired,
    recaptchaVisible,
    recaptchaSiteKey,
    recaptchaAction,
    termsAcceptanceRequired,
  } = kcContext;

  const { msg, advancedMsg } = i18n;

  const [isFormSubmittable, setIsFormSubmittable] = useState(false);
  const [areTermsAccepted, setAreTermsAccepted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const usesInvisibleRecaptcha =
    recaptchaRequired && !recaptchaVisible && recaptchaAction !== undefined;
  const isSubmitDisabled =
    !isFormSubmittable || (termsAcceptanceRequired && !areTermsAccepted);

  useLayoutEffect(() => {
    if (!usesInvisibleRecaptcha) {
      return;
    }

    const captchaWindow = window as Window & {
      onSubmitRecaptcha?: () => void;
    };

    captchaWindow.onSubmitRecaptcha = () => {
      formRef.current?.requestSubmit();
    };

    return () => {
      delete captchaWindow.onSubmitRecaptcha;
    };
  }, [usesInvisibleRecaptcha]);

  return (
    <Template
      kcContext={kcContext}
      i18n={i18n}
      doUseDefaultCss={doUseDefaultCss}
      classes={classes}
      headerNode={
        messageHeader !== undefined
          ? advancedMsg(messageHeader)
          : msg("registerTitle")
      }
      displayMessage={messagesPerField.exists("global")}
      displayRequiredFields
    >
      <form
        ref={formRef}
        id="kc-register-form"
        className={cn(kcClsx("kcFormClass"), "auth-form")}
        action={url.registrationAction}
        method="post"
        onSubmit={(event) => {
          if (isSubmitDisabled) {
            event.preventDefault();
          }
        }}
      >
        <UserProfileFormFields
          kcContext={kcContext}
          i18n={i18n}
          kcClsx={kcClsx}
          onIsFormSubmittableValueChange={setIsFormSubmittable}
          doMakeUserConfirmPassword={doMakeUserConfirmPassword}
        />
        {termsAcceptanceRequired && (
          <TermsAcceptance
            i18n={i18n}
            kcClsx={kcClsx}
            messagesPerField={messagesPerField}
            areTermsAccepted={areTermsAccepted}
            onAreTermsAcceptedValueChange={setAreTermsAccepted}
          />
        )}
        {recaptchaRequired && !usesInvisibleRecaptcha && (
          <div
            className="g-recaptcha"
            data-size="compact"
            data-sitekey={recaptchaSiteKey}
            data-action={recaptchaAction}
          />
        )}
        <div id="kc-form-buttons" className={kcClsx("kcFormButtonsClass")}>
          <Button
            className={cn(
              "auth-button auth-button-primary",
              usesInvisibleRecaptcha && "g-recaptcha",
            )}
            data-sitekey={usesInvisibleRecaptcha ? recaptchaSiteKey : undefined}
            data-callback={
              usesInvisibleRecaptcha ? "onSubmitRecaptcha" : undefined
            }
            data-action={usesInvisibleRecaptcha ? recaptchaAction : undefined}
            disabled={isSubmitDisabled}
            type="submit"
          >
            {msg("doRegister")}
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

function TermsAcceptance(props: {
  i18n: I18n;
  kcClsx: KcClsx;
  messagesPerField: Pick<KcContext["messagesPerField"], "existsError" | "get">;
  areTermsAccepted: boolean;
  onAreTermsAcceptedValueChange: (areTermsAccepted: boolean) => void;
}) {
  const {
    i18n,
    kcClsx,
    messagesPerField,
    areTermsAccepted,
    onAreTermsAcceptedValueChange,
  } = props;

  const { msg } = i18n;
  const hasTermsError = messagesPerField.existsError("termsAccepted");

  return (
    <div className={cn(kcClsx("kcFormGroupClass"), "auth-field")}>
      <div className="space-y-1">
        <h2 className="text-base font-semibold">{msg("termsTitle")}</h2>
        <div
          id="kc-registration-terms-text"
          className="text-sm text-muted-foreground"
        >
          {msg("termsText")}
        </div>
      </div>
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          id="termsAccepted"
          name="termsAccepted"
          className="mt-1 h-4 w-4 shrink-0 accent-primary"
          checked={areTermsAccepted}
          onChange={(event) =>
            onAreTermsAcceptedValueChange(event.target.checked)
          }
          aria-invalid={hasTermsError}
          aria-required="true"
          aria-describedby={
            hasTermsError
              ? "kc-registration-terms-text input-error-terms-accepted"
              : "kc-registration-terms-text"
          }
        />
        <label
          htmlFor="termsAccepted"
          className={cn(kcClsx("kcLabelClass"), "auth-label")}
        >
          {msg("acceptTerms")}
        </label>
      </div>
      {hasTermsError && (
        <span
          id="input-error-terms-accepted"
          className={cn(kcClsx("kcInputErrorMessageClass"), "auth-field-error")}
          aria-live="polite"
          dangerouslySetInnerHTML={{
            __html: kcSanitize(messagesPerField.get("termsAccepted")),
          }}
        />
      )}
    </div>
  );
}
