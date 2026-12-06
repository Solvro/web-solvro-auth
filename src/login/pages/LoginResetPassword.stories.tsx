import type { Meta, StoryObj } from "@storybook/react";

import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({
  pageId: "login-reset-password.ftl",
});

const meta = {
  title: "login/login-reset-password.ftl",
  component: KcPageStory,
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithEmailAndFieldError: Story = {
  args: {
    kcContext: {
      locale: { currentLanguageTag: "en" },
      realm: {
        loginWithEmailAllowed: true,
        registrationEmailAsUsername: true,
      },
      auth: { attemptedUsername: "jane@example.com" },
      messagesPerField: {
        existsError: (fieldName: string) => fieldName === "username",
        get: (fieldName: string) =>
          fieldName === "username"
            ? "Enter the email address associated with your account."
            : undefined,
      },
    },
  },
};

export const WithDuplicateEmails: Story = {
  args: {
    kcContext: {
      realm: {
        duplicateEmailsAllowed: true,
      },
    },
  },
};
