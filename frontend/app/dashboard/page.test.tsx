import { render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import {
  DashboardStatsResponse,
  DashboardTrendsResponse,
  IncidentResponse,
} from "@/app/types/types";
import Dashboard from "./page";

const { useDashboardStatsMock, useDashboardTrendsMock, useIncidentMock } = vi.hoisted(() => ({
  useDashboardStatsMock: vi.fn(),
  useDashboardTrendsMock: vi.fn(),
  useIncidentMock: vi.fn(),
}));

vi.mock("../hooks/useDashboardStats", () => ({
  useDashboardStats: useDashboardStatsMock,
  useDashboardTrends: useDashboardTrendsMock,
}));

vi.mock("../hooks/useIncident", () => ({
  useIncident: useIncidentMock,
}));

vi.mock("../components/dashboard/TrendChart", () => ({
  default: () => null,
}));

vi.mock("../components/incidents/ReportIncidentButton", () => ({
  default: () => null,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
  }),
  usePathname: () => "/dashboard",
}));

const statsResponse: DashboardStatsResponse = {
  data: {
    active: {
      value: 4,
      olderThan7Days: 1,
    },
    critical: {
      value: 2,
      unassigned: 1,
    },
    avgTTRMinutes: 90,
    resolvedLast24h: 3,
    investigating: 5,
    bySeverity: {
      CRITICAL: 2,
      HIGH: 4,
      MEDIUM: 3,
      LOW: 1,
    },
  },
};

const trendsResponse: DashboardTrendsResponse = {
  data: [
    { day: "2026-12-24", opened: 2, resolved: 1 },
    { day: "2026-12-25", opened: 3, resolved: 2 },
  ],
};

const incidentsResponse: IncidentResponse = {
  data: [],
  meta: {
    page: 1,
    pageSize: 5,
    total: 0,
    totalPages: 1,
  },
};

beforeEach(() => {
  useDashboardStatsMock.mockReset();
  useDashboardTrendsMock.mockReset();
  useIncidentMock.mockReset();

  useDashboardStatsMock.mockReturnValue({
    data: statsResponse,
    error: null,
    isLoading: false,
  });
  useDashboardTrendsMock.mockReturnValue({
    data: trendsResponse,
    error: null,
    isLoading: false,
  });
  useIncidentMock.mockReturnValue({
    data: incidentsResponse,
    error: null,
    isLoading: false,
  });
});

test("displays the correct dashboard metrics", () => {
  render(<Dashboard />);

  const activeCard = screen.getByText("Active Incidents").parentElement as HTMLElement;
  expect(within(activeCard).getByText("4", { exact: true })).toBeInTheDocument();
  expect(within(activeCard).getByText("1 older than 7 days")).toBeInTheDocument();

  const criticalCard = screen.getByText("Critical Severity").parentElement as HTMLElement;
  expect(within(criticalCard).getByText("2", { exact: true })).toBeInTheDocument();
  expect(within(criticalCard).getByText("1 unassigned")).toBeInTheDocument();

  const ttrCard = screen.getByText("Avg TTR (30d)").parentElement as HTMLElement;
  expect(within(ttrCard).getByText("1h 30m")).toBeInTheDocument();

  const resolvedCard = screen.getByText("Resolved (24h)").parentElement as HTMLElement;
  expect(within(resolvedCard).getByText("3", { exact: true })).toBeInTheDocument();

  const severityPanel = screen.getByText("Severity Distribution").parentElement as HTMLElement;
  expect(within(severityPanel).getByText("2 Issues")).toBeInTheDocument();
  expect(within(severityPanel).getByText("4 Issues")).toBeInTheDocument();
  expect(within(severityPanel).getByText("3 Issues")).toBeInTheDocument();
  expect(within(severityPanel).getByText("1 Issue")).toBeInTheDocument();

  const investigatingCard = screen.getByText("Under investigation").parentElement as HTMLElement;
  expect(within(investigatingCard).getByText("5", { exact: true })).toBeInTheDocument();
});

test("displays the loading state", () => {
  useDashboardStatsMock.mockReturnValue({
    data: undefined,
    error: null,
    isLoading: true,
  });

  render(<Dashboard />);

  expect(screen.getByText("Loading...")).toBeInTheDocument();
});

test("displays the error state", () => {
  useDashboardStatsMock.mockReturnValue({
    data: undefined,
    error: new Error("Failed to load stats"),
    isLoading: false,
  });

  render(<Dashboard />);

  expect(screen.getByText("Failed to load stats...")).toBeInTheDocument();
});
