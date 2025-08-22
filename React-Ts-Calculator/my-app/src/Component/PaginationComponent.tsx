import React, { useState, useEffect } from "react";
import { Box, Typography, Button, TextField } from "@mui/material";
import { CalculatorStyle } from "./CalStyle";
import axios from "axios";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import FileCopyIcon from "@mui/icons-material/FileCopyOutlined";
import SaveIcon from "@mui/icons-material/Save";
import PrintIcon from "@mui/icons-material/Print";
import ShareIcon from "@mui/icons-material/Share";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
const PaginationComponent = () => {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(6);
  const [NewProduct, setNewProduct] = React.useState("");
  const [productbyname, setProductByname] = React.useState("");
  const [x, setX] = useState([]);
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setData(res.data);
        console.log(res.data);
      })
      .catch(() => {
        alert("Something went Wrong");
      });
  }, []);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const nPages = Math.ceil(data.length / recordsPerPage);
  const handlePageChange = (e: React.ChangeEvent<unknown>, value: number) => {
    console.log(value);
    setCurrentPage(value);
  };
  const SortProductsAsc = (e: any) => {
    setNewProduct(e.target.value);
  };
   if(NewProduct === "Home"){
      console.log(NewProduct)
   }
  else if (NewProduct === "Asc") {
    data.sort((a: any, b: any) => a.price - b.price);
  } else if (NewProduct === "Dsc") {
    data.sort((a: any, b: any) => b.price - a.price);
  }
 
  const checkname = (e: any) => {
    setProductByname(e.target.value);
    filteredProduct();
  };
  const filteredProduct = () => {
    const MyPro = data.filter((item: any) => {
      return item.title.toLowerCase().includes(productbyname.toLowerCase());
    });
    if (MyPro) {
      setX(MyPro);
    }
  };
  const myData = productbyname == "" ? data : x;
  return (
    <Box sx={CalculatorStyle.cardParent}>
      <Box sx={{ textAlign: "center" }}>
        <Box sx={CalculatorStyle.nav}>
          <Typography variant="h4">Product-List</Typography>
        </Box>
        <Box
          sx={{
            width: "100%",
            borderRadius:"15px",
            height:'8vh',
            marginTop: "20px",
            alignItems: "center",
            display: "flex",
            justifyContent: "space-between",
         
          }}
        >
          <Box sx={{ width: {lg:"20%",sm:"30%",},display:{lg:"block",sm:"block",xs:"none"},marginLeft:'3%'}}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Sort-Price</InputLabel>
              <Select
                label="Sort-Price" 
                onChange={SortProductsAsc}
                defaultValue="Home"
                value={NewProduct}
              >
                <MenuItem value={"Home"}>Home</MenuItem>
                <MenuItem value={"Asc"}>Asc</MenuItem>
                <MenuItem value={"Dsc"}>Dsc</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box sx={{width:{lg:"20%",sm:"35%",xs:"100%"},marginRight:'3%'}}>
            <Box component={TextField}  placeholder="Search product" value={productbyname} onChange={checkname} sx={{width:{lg:"100%",sm:"100%",xs:"100%"}}}/>
             
          </Box>
        </Box>
        {
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              justifyContent: "space-evenly",
              margin: "15px",
              flexDirection: {lg:"row",sm:"column",md:"column",xs:'column'},
              
            }}
          >
            {myData.length > 0 ? (
              myData
                .slice(indexOfFirstRecord, indexOfLastRecord)
                .map((item: any) => {
                  return (
                    <Box sx={CalculatorStyle.productCard}>
                      <Box
                        component={"img"}
                        src={item.image}
                        sx={{ width: "200px", height: "180px",filter:"grayScale(10%)" }}
                      />
                      <Typography variant="h6">Price:${item.price}</Typography>
                      <Typography sx={{padding:{xs:"10px"}}}>{item.title}</Typography>
                    </Box>
                  );
                })
            ) : (
              <Box>
                <Box
                  component={"img"}
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdyL6HoVw6uxTZHQavQbLXYpei0HzYKwopY384WsWYWm6990zC"
                  sx={{ width: "500px", height: "500px"}}
                />
                <Typography variant="h3">No data Available</Typography>
              </Box>
            )}
          </Box>
            
        }
        <Stack sx={{ alignItems: "center", marginTop: "2%" }}>
          <Box sx={CalculatorStyle.paginationCard}>
            <Pagination
              count={nPages}
              color="secondary"
              onChange={handlePageChange}
            />
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

export default PaginationComponent;
