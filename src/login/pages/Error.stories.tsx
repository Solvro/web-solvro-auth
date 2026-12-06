import type { Meta, StoryObj } from "@storybook/react";

import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "error.ftl" });

const meta = {
  title: "login/error.ftl",
  component: KcPageStory,
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithReturnLink: Story = {
  args: {
    kcContext: {
      client: { baseUrl: "/example-app" },
      message: {
        type: "error",
        summary:
          "Sesja logowania wygasła. Wróć do aplikacji i <strong>spróbuj zalogować się ponownie</strong>. Jeśli problem się powtórzy, skontaktuj się z administratorem aplikacji.",
      },
    },
  },
};

export const WithoutReturnLink: Story = {
  args: {
    kcContext: {
      locale: { currentLanguageTag: "en" },
      client: { baseUrl: "/example-app" },
      skipLink: true,
      message: {
        summary: "Your session has expired. Start a new sign-in session.",
      },
    },
  },
};

export const WithoutClientBaseUrl: Story = {
  args: {
    kcContext: {
      client: { baseUrl: "" },
      skipLink: false,
    },
  },
};
