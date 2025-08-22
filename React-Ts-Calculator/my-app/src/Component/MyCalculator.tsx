import React, { useState } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import { CalculatorStyle } from "./CalStyle";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import Switch, { SwitchProps } from "@mui/material/Switch";
const label = { inputProps: { "aria-label": "Switch demo" } };
const MyCalculator = () => {
  const [value, setValue] = useState<string>("");
  const [toogle, setToggle] = useState<boolean>(false);
  const DisplayNumber = (e: any) => {
    const myOperator = ["-", "+", "/", "*", "%", "."];
    if (
      myOperator.includes(value[value.length - 1]) &&
      myOperator.includes(e.target.value)
    ) {
      setValue((value) => value.slice(0, -1) + e.target.value);
    } else {
      setValue((value) => value + e.target.value);
    }
  };
  const clear = () => {
    setValue("");
  };
  const EqualValue = () => {
    try {
      setValue(eval(value));
    } catch (error) {}
  };
  const Removevalue = () => {
    try {
      setValue(value.slice(0, -1));
    } catch (error) {}
  };
  const backGround = toogle ? "rgb(48,48,46)" : "rgb(167,168,171)";
  const handletoggle = () => {
    setToggle((prevToggle) => !prevToggle);
  };
  return (
    <Box sx={CalculatorStyle.parent}>
      <Box sx={{ ...CalculatorStyle.Box1, backgroundColor: backGround }}>
        <Typography variant="h4" sx={CalculatorStyle.clcttext}>
          My-Calculator
        </Typography>
        <Switch
          {...label}
          defaultChecked
          color="secondary"
          onClick={handletoggle}
          data-testid="ToggleSwitch"
        />
        <Box sx={CalculatorStyle.InputScreenBox}>
          <TextField
            value={value}
            inputProps={{"data-testid":"InputValue"}}
            sx={{
              width: "100%",
              "& .MuiInputBase-root": {
                height: 0,
                color: "rgb(114,50,250)",
                fontSize: "30px",
                fontWeight: "bold",
              },
              "& fieldset": { border: "none" },
            }}
          />
        </Box>
        <Box sx={{ ...CalculatorStyle.Box2, backgroundColor: backGround }}>
          <Button
            sx={CalculatorStyle.opertorBtn}
            onClick={clear}
            data-testid="Allclear"
          >
            AC
          </Button>
          <Button
            sx={CalculatorStyle.opertorBtn}
            onClick={Removevalue}
            data-testid="RemoveValue"
          >
            <ArrowCircleLeftIcon sx={{ width: "40px", height: "40px" }} />
          </Button>
          <Button
            sx={CalculatorStyle.opertorBtn}
            value="%"
            onClick={DisplayNumber}
            data-testid="DisplayNumbercall"
          >
            %
          </Button>
          <Button
            sx={CalculatorStyle.opertorBtn}
            onClick={DisplayNumber}
            value="."
            data-testid="DisplayNumbercall"
          >
            .
          </Button>
          <Button
            sx={CalculatorStyle.opertorBtn}
            onClick={DisplayNumber}
            value="-"
            data-testid="DisplayNumbercall"
          >
            -
          </Button>
          <Button
            sx={CalculatorStyle.opertorBtn}
            value="*"
            onClick={DisplayNumber}
            data-testid="valueX"
          >
            X
          </Button>
          <Button
            sx={CalculatorStyle.opertorBtn}
            value="/"
            onClick={DisplayNumber}
            data-testid="Value-/"
          >
            /
          </Button>
          <Button
            sx={CalculatorStyle.button}
            onClick={DisplayNumber}
            value="9"
            data-testid="Number9"
          >
            9
          </Button>
          <Button
            sx={CalculatorStyle.button}
            onClick={DisplayNumber}
            value="6"
            data-testid="Number6"
          >
            6
          </Button>
          <Button
            sx={CalculatorStyle.button}
            onClick={DisplayNumber}
            value="4"
            data-testid="DisplayNumbercall"
          >
            4
          </Button>
          <Button
            sx={CalculatorStyle.opertorBtn}
            onClick={DisplayNumber}
            value="+"
            data-testid="AdditionBtn"
          >
            +
          </Button>
          <Button
            sx={CalculatorStyle.button}
            value="7"
            onClick={DisplayNumber}
            data-testid="DisplayNumbercall"
          >
            7
          </Button>
          <Button
            sx={CalculatorStyle.button}
            value="5"
            onClick={DisplayNumber}
            data-testid="DisplayNumbercall"
          >
            5
          </Button>
          <Button
            sx={CalculatorStyle.button}
            onClick={DisplayNumber}
            value="1"
            data-testid="DisplayNumbercall"
          >
            1
          </Button>
          <Button
            sx={CalculatorStyle.button}
            onClick={DisplayNumber}
            value="2"
            data-testid="DisplayNumbercall"
          >
            2
          </Button>
          <Button
            sx={{ ...CalculatorStyle.opertorBtn, width: "38%" }}
            onClick={EqualValue}
            value="="
            data-testid="EqualValueButton"
          >
            =
          </Button>
          <Button
            sx={CalculatorStyle.LastBtn}
            onClick={DisplayNumber}
            value="0"
            data-testid="DisplayNumbercall"
          >
            0
          </Button>
          <Button
            sx={CalculatorStyle.button}
            value="8"
            onClick={DisplayNumber}
            data-testid="DisplayNumbercall"
          >
            8
          </Button>
          <Button
            sx={CalculatorStyle.button}
            value="3"
            onClick={EqualValue}
          >
            3
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default MyCalculator;
