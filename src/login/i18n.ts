/* eslint-disable @typescript-eslint/no-unused-vars */
import { i18nBuilder } from "keycloakify/login";

import type { ThemeName } from "../kc.gen";

/** @see: https://docs.keycloakify.dev/features/i18n */
const { useI18n, ofTypeI18n } = i18nBuilder
  .withThemeName<ThemeName>()
  .withCustomTranslations<"authRequiredSelection">({
    en: {
      authRequiredSelection: "Select at least one option.",
    },
    pl: {
      authRequiredSelection: "Wybierz co najmniej jedną opcję.",
      ...{
        "identity-provider-login-label": "Lub zaloguj się przez",
        loginAccountTitle: "Zaloguj się",
        doLogIn: "Zaloguj się",
        doRegister: "Zarejestruj się",
        username: "Nazwa użytkownika",
        usernameOrEmail: "Nazwa użytkownika lub e-mail",
        showPassword: "Pokaż hasło",
        hidePassword: "Ukryj hasło",
      },
    },
  })
  .build();

type I18n = typeof ofTypeI18n;

type I18nMessage = I18n["msg"];

export { useI18n, type I18n, type I18nMessage };
