import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { Team, TeamsResponse } from "@/app/types/types";
import ReportIncidentModal from "./ReportIncidentModal";

const { mutate, useTeamsMock } = vi.hoisted(() => ({
  mutate: vi.fn(),
  useTeamsMock: vi.fn(),
}));

vi.mock("@/app/hooks/useCreateIncident", () => ({
  useCreateIncident: () => ({
    mutate,
    isPending: false,
  }),
}));

vi.mock("@/app/hooks/useTeams", () => ({
  useTeams: useTeamsMock,
}));

const teams: Team[] = [
  {
    teamId: "team-platform",
    name: "Platform",
    createdAt: "2026-12-01T09:00:00.000Z",
    members: [],
    incidents: [],
  },
  {
    teamId: "team-payments",
    name: "Payments",
    createdAt: "2026-12-01T09:00:00.000Z",
    members: [],
    incidents: [],
  },
];

const teamsResponse: TeamsResponse = { data: teams };

const renderModal = (onClose = vi.fn()) => {
  render(<ReportIncidentModal isOpen onClose={onClose} />);
  return onClose;
};

const fillForm = async (
  user: ReturnType<typeof userEvent.setup>,
  title: string,
  description: string,
) => {
  await user.type(screen.getByLabelText("Title"), title);
  await user.type(screen.getByLabelText("Description"), description);
};

beforeEach(() => {
  mutate.mockReset();
  useTeamsMock.mockReset();
  useTeamsMock.mockReturnValue({
    data: teamsResponse,
    error: null,
    isLoading: false,
  });
});

test("keeps submit disabled when title and description are empty", () => {
  renderModal();

  expect(
    screen.getByRole("button", { name: "Submit Incident Report" })
  ).toBeDisabled();
});

test("keeps submit disabled when the title contains only whitespace", async () => {
  const user = userEvent.setup();
  renderModal();

  await fillForm(user, "   ", "Checkout requests are timing out.");

  expect(
    screen.getByRole("button", { name: "Submit Incident Report" })
  ).toBeDisabled();
});

test("keeps submit disabled when the description contains only whitespace", async () => {
  const user = userEvent.setup();
  renderModal();

  await fillForm(user, "API Gateway Timeout in US-East-1", "   ");

  expect(
    screen.getByRole("button", { name: "Submit Incident Report" })
  ).toBeDisabled();
});

test("enables submit when valid required fields are entered", async () => {
  const user = userEvent.setup();
  renderModal();

  await fillForm(user, "API Gateway Timeout in US-East-1", "Checkout requests are timing out.");

  expect(
    screen.getByRole("button", { name: "Submit Incident Report" })
  ).toBeEnabled();
});

test("submits the form with the selected team, default priority, and OPEN status", async () => {
  const user = userEvent.setup();
  renderModal();

  await fillForm(user, "API Gateway Timeout in US-East-1", "Checkout requests are timing out.");
  await user.selectOptions(screen.getByLabelText("Team"), "team-platform");
  await user.click(screen.getByRole("button", { name: "Submit Incident Report" }));

  expect(mutate).toHaveBeenCalledTimes(1);
  expect(mutate.mock.calls[0][0]).toEqual({
    title: "API Gateway Timeout in US-East-1",
    description: "Checkout requests are timing out.",
    priority: "LOW",
    status: "OPEN",
    teamId: "team-platform",
  });
});

test("cancel closes the modal without submitting", async () => {
  const user = userEvent.setup();
  const onClose = renderModal();

  await user.click(screen.getByRole("button", { name: "Cancel" }));

  expect(onClose).toHaveBeenCalledTimes(1);
  expect(mutate).not.toHaveBeenCalled();
});
