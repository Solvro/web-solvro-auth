import type { Meta, StoryObj } from "@storybook/react";

import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({
  pageId: "login-update-profile.ftl",
});

const meta = {
  title: "login/login-update-profile.ftl",
  component: KcPageStory,
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const RequiredAction: Story = {
  args: {
    kcContext: {
      profile: {
        attributesByName: {
          username: { value: "jan.kowalski", readOnly: true },
          email: { value: "jan@example.com" },
          firstName: { value: "Jan" },
          lastName: { value: "Kowalski" },
        },
      },
      messagesPerField: {
        existsError: (fieldName: string) => fieldName === "email",
        get: (fieldName: string) =>
          fieldName === "email"
            ? "Ten adres e-mail jest już używany."
            : undefined,
      },
    },
  },
};

export const ApplicationInitiated: Story = {
  args: {
    kcContext: {
      locale: { currentLanguageTag: "en" },
      isAppInitiatedAction: true,
    },
  },
};
