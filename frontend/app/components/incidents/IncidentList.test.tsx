import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { Incident, IncidentResponse } from "@/app/types/types";
import IncidentList from "./IncidentList";

const { useIncidentMock } = vi.hoisted(() => ({
  useIncidentMock: vi.fn(),
}));

vi.mock("../../hooks/useIncident", () => ({
  useIncident: useIncidentMock,
}));

vi.mock("../../hooks/useMediaQuery", () => ({
  useMediaQuery: () => false,
}));

vi.mock("../../hooks/useUpdateIncidents", () => ({
  useUpdateIncident: () => ({
    mutate: vi.fn(),
    isPending: false,
  }),
}));

const incidents: Incident[] = [
  {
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
  },
  {
    incidentId: "inc-1043",
    incidentCode: "INC-1043",
    title: "Payment Service Latency Spike",
    description: "Payment requests are exceeding the latency threshold.",
    status: "INVESTIGATING",
    priority: "HIGH",
    evidence: null,
    reporterId: "user-3",
    assigneeId: "user-4",
    teamId: "team-2",
    team: { teamId: "team-2", name: "Payments" },
    createdAt: "2026-12-25T11:00:00.000Z",
    resolvedAt: null,
    assignee: { userId: "user-4", username: "jordan" },
  },
];

const response = (
  data: Incident[] = [],
  total = data.length,
  totalPages = 1,
): IncidentResponse => ({
  data,
  meta: {
    page: 1,
    pageSize: 6,
    total,
    totalPages,
  },
});

beforeEach(() => {
  useIncidentMock.mockReset();
  useIncidentMock.mockReturnValue({
    data: response(),
    error: null,
    isLoading: false,
  });
});

test("shows the loading state while incidents are loading", () => {
  useIncidentMock.mockReturnValue({
    data: undefined,
    error: null,
    isLoading: true,
  });

  render(<IncidentList />);

  expect(screen.getByText("Loading...")).toBeInTheDocument();
  expect(screen.queryByText("All Incidents")).not.toBeInTheDocument();
});

test("shows the error state when incidents fail to load", () => {
  useIncidentMock.mockReturnValue({
    data: undefined,
    error: new Error("fail"),
    isLoading: false,
  });

  render(<IncidentList />);

  expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  expect(screen.queryByText("No incidents found")).not.toBeInTheDocument();
});

test("shows the empty state when there are no incidents", () => {
  useIncidentMock.mockReturnValue({
    data: response([], 0),
    error: null,
    isLoading: false,
  });

  render(<IncidentList />);

  expect(screen.getByText("No incidents found")).toBeInTheDocument();
  expect(screen.getByText("0 items")).toBeInTheDocument();
});

test("renders incident rows from the query response", () => {
  useIncidentMock.mockReturnValue({
    data: response(incidents),
    error: null,
    isLoading: false,
  });

  render(<IncidentList />);

  expect(screen.getByText(incidents[0].title)).toBeInTheDocument();
  expect(screen.getByText(incidents[0].incidentCode)).toBeInTheDocument();
  expect(screen.getByText(incidents[1].title)).toBeInTheDocument();
  expect(screen.getByText(incidents[1].incidentCode)).toBeInTheDocument();
  expect(screen.getByText("2 items")).toBeInTheDocument();
});

test.each([
  ["Open", "OPEN"],
  ["Resolved", "RESOLVED"],
])("filters incidents to %s and resets the query arguments", async (filter, status) => {
  const user = userEvent.setup();
  useIncidentMock.mockReturnValue({
    data: response(incidents),
    error: null,
    isLoading: false,
  });

  render(<IncidentList />);
  await user.click(screen.getByRole("button", { name: filter }));

  expect(useIncidentMock).toHaveBeenLastCalledWith(1, 6, status);
});

test("disables Previous on page 1 and navigates to page 2 with Next", async () => {
  const user = userEvent.setup();
  useIncidentMock.mockReturnValue({
    data: response(incidents, 18, 3),
    error: null,
    isLoading: false,
  });

  render(<IncidentList />);

  expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();

  await user.click(screen.getByRole("button", { name: "Next page" }));
  expect(useIncidentMock).toHaveBeenLastCalledWith(2, 6, undefined);
});

test("disables Next on the last page", async () => {
  const user = userEvent.setup();
  useIncidentMock.mockReturnValue({
    data: response(incidents, 18, 3),
    error: null,
    isLoading: false,
  });

  render(<IncidentList />);

  await user.click(screen.getByRole("button", { name: "3" }));

  expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
});

test("opens and closes incident details from the list", async () => {
  const user = userEvent.setup();
  useIncidentMock.mockReturnValue({
    data: response(incidents),
    error: null,
    isLoading: false,
  });

  render(<IncidentList />);
  await user.click(screen.getByText(incidents[0].title));

  expect(screen.getByRole("heading", { name: "Incident Details" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: incidents[0].title })).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Close details" }));

  expect(screen.queryByRole("heading", { name: "Incident Details" })).not.toBeInTheDocument();
});

test("resets to page 1 when the filter changes", async () => {
  const user = userEvent.setup();
  useIncidentMock.mockReturnValue({
    data: response(incidents, 18, 3),
    error: null,
    isLoading: false,
  });

  render(<IncidentList />);

  await user.click(screen.getByRole("button", { name: "3" }));
  expect(useIncidentMock).toHaveBeenLastCalledWith(3, 6, undefined);

  await user.click(screen.getByRole("button", { name: "Open" }));
  expect(useIncidentMock).toHaveBeenLastCalledWith(1, 6, "OPEN");
});

test("returns to all incidents with an undefined status filter", async () => {
  const user = userEvent.setup();
  useIncidentMock.mockReturnValue({
    data: response(incidents),
    error: null,
    isLoading: false,
  });

  render(<IncidentList />);

  await user.click(screen.getByRole("button", { name: "Open" }));
  await user.click(screen.getByRole("button", { name: "All" }));

  expect(useIncidentMock).toHaveBeenLastCalledWith(1, 6, undefined);
});
