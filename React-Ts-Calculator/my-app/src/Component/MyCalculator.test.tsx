import MyCalculator from "./MyCalculator";
import { fireEvent, getByRole, render } from "@testing-library/react";
describe("My calculatorApp", () => {
  test("when i Click A/c Button All data would Clear", () => {
    const { getByTestId, getByRole } = render(<MyCalculator />);
    const AcButton = getByTestId("Allclear");
    fireEvent.click(AcButton);
    const ToggleButton = getByTestId("ToggleSwitch");
    fireEvent.click(ToggleButton);
    const RemoveValue = getByTestId("RemoveValue");
    fireEvent.click(RemoveValue);
    const EqualValueButton = getByTestId("EqualValueButton");
    fireEvent.click(EqualValueButton);
    const InputTextField = getByTestId("InputValue");
    fireEvent.change(InputTextField, { target: { value: "123" } });
  });
  test("Addidtion of value", () => {
    const { getByTestId } = render(<MyCalculator />);
    const AdditionButton = getByTestId("AdditionBtn");
    const Number9 = getByTestId("Number9");
    const Number6 = getByTestId("Number6");
    fireEvent.click(Number9);
    fireEvent.click(AdditionButton);
    fireEvent.click(Number6);
    const EqualValueButton = getByTestId("EqualValueButton");
    fireEvent.click(EqualValueButton);
    const InputTextField = getByTestId("InputValue");
    expect(InputTextField).toHaveValue("15");
  });
  test("should have only one operater by replacing one", () => {
    const { getByTestId } = render(<MyCalculator />);
    const XButton = getByTestId("valueX");
    const DivideButton = getByTestId("Value-/");
    fireEvent.click(XButton);
    fireEvent.click(DivideButton);
    const InputTextField = getByTestId("InputValue");
    expect(InputTextField).toHaveValue("/");
  });
});
