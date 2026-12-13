import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MyLearningPage } from "@/features/learning/components/my-learning";
import { repositories } from "@/lib/repositories";
import { useSessionStore } from "@/stores/session-store";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn() }), usePathname: () => "/learning" }));

describe("My Learning", () => {
  it("keeps loading, without crashing, while the signed-in user's record has not arrived", async () => {
    useSessionStore.getState().signIn("u-john");
    vi.spyOn(repositories.organisation, "listUsers").mockImplementation(() => new Promise(() => {}));
    const sessions = vi.spyOn(repositories.learning, "listSessions");
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <MyLearningPage />
      </QueryClientProvider>,
    );
    await vi.waitFor(() => expect(sessions).toHaveBeenCalled());
    await vi.waitFor(() => expect(client.isFetching()).toBe(1)); // everything but the users list
    expect(screen.getAllByRole("status", { name: "Loading" }).length).toBeGreaterThan(0);
  });
});
