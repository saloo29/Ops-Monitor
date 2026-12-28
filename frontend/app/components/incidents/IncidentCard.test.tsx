import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { Incident } from "@/app/types/types";
import IncidentCard from "./IncidentCard";

const { mutate } = vi.hoisted(() => ({
  mutate: vi.fn(),
}));

vi.mock("@/app/hooks/useUpdateIncidents", () => ({
  useUpdateIncident: () => ({
    mutate,
    isPending: false,
  }),
}));

const openIncident: Incident = {
  incidentId: "inc-1042",
  incidentCode: "INC-1042",
  title: "API Gateway Timeout in US-East-1",
  description: "Checkout requests time out after 30 seconds.",
  status: "OPEN",
  priority: "CRITICAL",
  evidence: null,
  reporterId: "user-1",
  assigneeId: "user-2",
  teamId: "team-1",
  team: { teamId: "team-1", name: "Platform" },
  createdAt: "2026-12-25T10:00:00.000Z",
  resolvedAt: null,
  assignee: { userId: "user-2", username: "alex" },
};

const resolvedIncident: Incident = {
  ...openIncident,
  status: "RESOLVED",
  resolvedAt: "2026-12-25T12:30:00.000Z",
};

beforeEach(() => {
  mutate.mockClear();
});

test("renders incident details", () => {
  render(<IncidentCard incident={openIncident} />);

  expect(
    screen.getByRole("heading", { name: openIncident.title })
  ).toBeInTheDocument();
  expect(screen.getByText(openIncident.incidentCode)).toBeInTheDocument();
  expect(screen.getByText(openIncident.description)).toBeInTheDocument();
  expect(screen.getByText("CRITICAL")).toBeInTheDocument();
  expect(screen.getAllByText("OPEN")[0]).toBeVisible();
  expect(
    screen.getByRole("button", { name: "Move To INVESTIGATING" })
  ).toBeInTheDocument();
  expect(screen.getByText("ALEX")).toBeInTheDocument();
});

test("moves an open incident to investigating", async () => {
  const user = userEvent.setup();
  render(<IncidentCard incident={openIncident} />);

  await user.click(screen.getByRole("button", { name: "Move To INVESTIGATING" }));

  expect(mutate).toHaveBeenCalledTimes(1);
  expect(mutate).toHaveBeenCalledWith({
    incidentId: openIncident.incidentId,
    status: "INVESTIGATING",
  });
});

test("reopens a resolved incident", async () => {
  const user = userEvent.setup();
  render(<IncidentCard incident={resolvedIncident} />);

  expect(
    screen.queryAllByRole("button", { name: /Move To/ })
  ).toHaveLength(0);

  await user.click(screen.getByRole("button", { name: "REOPEN" }));

  expect(mutate).toHaveBeenCalledTimes(1);
  expect(mutate).toHaveBeenCalledWith({
    incidentId: resolvedIncident.incidentId,
    status: "OPEN",
  });
});
