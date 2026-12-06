import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { clsx } from "keycloakify/tools/clsx";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import {
  CheckCircleIcon,
  ChevronDownIcon,
  CircleAlertIcon,
  Globe2Icon,
  InfoIcon,
  RotateCcwIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { useEffect } from "react";

import solvroMark from "../assets/solvro-mark.svg";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import type { KcContext } from "./KcContext";
import type { I18n } from "./i18n";

const alertIcons = {
  error: CircleAlertIcon,
  warning: TriangleAlertIcon,
  success: CheckCircleIcon,
  info: InfoIcon,
};

const alertIconClasses = {
  error: "kcFeedbackErrorIcon",
  warning: "kcFeedbackWarningIcon",
  success: "kcFeedbackSuccessIcon",
  info: "kcFeedbackInfoIcon",
} as const;

export function TemplateCustom(props: TemplateProps<KcContext, I18n>) {
  const {
    displayInfo = false,
    displayMessage = true,
    displayRequiredFields = false,
    headerNode,
    socialProvidersNode = null,
    infoNode = null,
    documentTitle,
    bodyClassName,
    kcContext,
    i18n,
    doUseDefaultCss,
    classes,
    children,
  } = props;

  const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });
  const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;
  const { realm, auth, url, message, isAppInitiatedAction } = kcContext;
  const languageTag = currentLanguage.languageTag;

  useEffect(() => {
    document.title =
      documentTitle ?? msgStr("loginTitle", realm.displayName || realm.name);
  }, [documentTitle, msgStr, realm.displayName, realm.name]);

  useEffect(() => {
    const html = document.documentElement;
    const previousLanguage = html.lang;
    html.lang = languageTag;

    return () => {
      html.lang = previousLanguage;
    };
  }, [languageTag]);

  useSetClassName({
    qualifiedName: "html",
    className: kcClsx("kcHtmlClass"),
  });

  useSetClassName({
    qualifiedName: "body",
    className: bodyClassName ?? kcClsx("kcBodyClass"),
  });

  const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

  if (!isReadyToRender) {
    return null;
  }

  // Keycloak hides action reminders when the application initiated the action.
  const showMessage =
    displayMessage &&
    message !== undefined &&
    (message.type !== "warning" || !isAppInitiatedAction);
  const AlertIcon = showMessage ? alertIcons[message.type] : undefined;

  return (
    <main
      className={clsx(
        "auth-shell",
        kcContext.pageId === "login.ftl" && "auth-sign-in",
      )}
    >
      <Card className="auth-card">
        <header className="auth-header">
          {realm.internationalizationEnabled && enabledLanguages.length > 1 && (
            <div id="kc-locale-wrapper" className="auth-locale">
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    className="auth-locale-trigger"
                  >
                    <Globe2Icon aria-hidden="true" />
                    <span lang={languageTag}>{currentLanguage.label}</span>
                    <span className="sr-only">{msg("languages")}</span>
                    <ChevronDownIcon aria-hidden="true" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="auth-locale-menu"
                  portalled={false}
                >
                  {enabledLanguages.map(({ languageTag, href, label }, i) => (
                    <DropdownMenuItem key={languageTag} asChild>
                      <a
                        id={`language-${i + 1}`}
                        lang={languageTag}
                        hrefLang={languageTag}
                        href={href}
                        aria-current={
                          languageTag === currentLanguage.languageTag
                        }
                        dir="auto"
                      >
                        {label}
                      </a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
          <div className="auth-brand">
            <div className="auth-brand-mark">
              {/* Solvro's mark from web-hrownik/src/assets/logo_solvro.svg. */}
              <img src={solvroMark} alt="" width={44} height={35} />
            </div>
            <span>Solvro Auth</span>
          </div>
          <h1 id="kc-page-title">{headerNode}</h1>
          {auth?.showUsername && !auth.showResetCredentials && (
            <div
              id="kc-username"
              className={clsx(
                "auth-attempted-user",
                kcClsx("kcFormGroupClass"),
              )}
            >
              <span id="kc-attempted-username">{auth.attemptedUsername}</span>
              <a
                id="reset-login"
                className="auth-link"
                href={url.loginRestartFlowUrl}
              >
                <RotateCcwIcon aria-hidden="true" />
                {msg("restartLoginTooltip")}
              </a>
            </div>
          )}
          {displayRequiredFields && (
            <p className="auth-required-fields">
              <span className="required">* </span>
              {msg("requiredFields")}
            </p>
          )}
        </header>
        <div id="kc-content">
          <div id="kc-content-wrapper">
            {showMessage && AlertIcon && (
              <div
                role={
                  message.type === "error" || message.type === "warning"
                    ? "alert"
                    : "status"
                }
                className={clsx(
                  "auth-alert",
                  `alert-${message.type}`,
                  kcClsx("kcAlertClass"),
                  `pf-m-${message.type === "error" ? "danger" : message.type}`,
                )}
              >
                <AlertIcon
                  aria-hidden="true"
                  className={kcClsx(alertIconClasses[message.type])}
                />
                <div
                  className={clsx(
                    "auth-alert-message",
                    kcClsx("kcAlertTitleClass"),
                  )}
                  dangerouslySetInnerHTML={{
                    __html: kcSanitize(message.summary),
                  }}
                />
              </div>
            )}
            {children}
            {auth?.showTryAnotherWayLink && (
              <form
                id="kc-select-try-another-way-form"
                action={url.loginAction}
                method="post"
                className="auth-alternate"
              >
                <input type="hidden" name="tryAnotherWay" value="on" />
                <button
                  id="try-another-way"
                  type="submit"
                  className="auth-link"
                >
                  {msg("doTryAnotherWay")}
                </button>
              </form>
            )}
            {socialProvidersNode}
          </div>
        </div>
        {displayInfo && (
          <div
            id="kc-info"
            className={clsx("auth-info", kcClsx("kcSignUpClass"))}
          >
            <div
              id="kc-info-wrapper"
              className={kcClsx("kcInfoAreaWrapperClass")}
            >
              {infoNode}
            </div>
          </div>
        )}
      </Card>
    </main>
  );
}
