import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ContactForm from "../components/ContactForm";
import CrudManager from "../components/CrudManager";
import { useAuth } from "../AuthContext";

// Fake the login state and the backend so tests run without a server
vi.mock("../AuthContext", () => ({ useAuth: vi.fn() }));
vi.mock("../api", () => ({
  api: vi.fn().mockResolvedValue([{ _id: "1", title: "Sample Project" }]),
}));

afterEach(cleanup);

describe("ContactForm", () => {
  it("shows validation errors when submitted empty", () => {
    render(<MemoryRouter><ContactForm /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(screen.getByText("First name is required.")).toBeTruthy();
    expect(screen.getByText("Message is required.")).toBeTruthy();
  });
});

describe("CrudManager roles", () => {
  it("lets an admin edit and delete", async () => {
    useAuth.mockReturnValue({ user: { role: "admin" } });
    render(<CrudManager title="Projects" path="/api/projects" />);
    expect(await screen.findByRole("button", { name: "Edit" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Delete" })).toBeTruthy();
  });

  it("gives a normal user view-only access", async () => {
    useAuth.mockReturnValue({ user: { role: "user" } });
    render(<CrudManager title="Projects" path="/api/projects" />);
    expect(await screen.findByText("Sample Project")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
