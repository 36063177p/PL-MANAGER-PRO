import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import TeamDashboard from "@/components/TeamDashboard";

describe("TeamDashboard", () => {
  it("renders setup screen initially", () => {
    render(<TeamDashboard />);
    expect(screen.getByText("⚽ PL Manager Pro")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your name...")).toBeInTheDocument();
  });

  it("disables start button when name is empty", () => {
    render(<TeamDashboard />);
    const button = screen.getByTestId("start-button");
    expect(button).toBeDisabled();
  });

  it("transitions to dashboard after entering name", () => {
    render(<TeamDashboard />);
    const input = screen.getByTestId("manager-input");
    const button = screen.getByTestId("start-button");

    fireEvent.change(input, { target: { value: "Test Manager" } });
    expect(button).not.toBeDisabled();

    fireEvent.click(button);
    expect(screen.getByTestId("manager-display")).toHaveTextContent("Test Manager");
  });

  it("shows play match button after setup", () => {
    render(<TeamDashboard />);
    fireEvent.change(screen.getByTestId("manager-input"), { target: { value: "Boss" } });
    fireEvent.click(screen.getByTestId("start-button"));
    expect(screen.getByTestId("play-match-button")).toBeInTheDocument();
  });

  it("shows match result after playing", () => {
    render(<TeamDashboard />);
    fireEvent.change(screen.getByTestId("manager-input"), { target: { value: "Boss" } });
    fireEvent.click(screen.getByTestId("start-button"));
    fireEvent.click(screen.getByTestId("play-match-button"));
    expect(screen.getByTestId("match-result")).toBeInTheDocument();
  });
});
