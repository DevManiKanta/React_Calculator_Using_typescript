export const CalculatorStyle = {
  parent: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    // backgroundColor: "rgb(252,205,18)"
    backgroundImage: "url(https://img.freepik.com/free-vector/mathematical-geometric-background-vector-gradient-blue-education-remix_53876-114100.jpg?size=626&ext=jpg&ga=GA1.1.806405446.1701862305&semt=ais)",
    backgroundPosition: "center center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat"
  },
  Box1: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-evenly",
    flexDirection:"column",
    width: "30%",
    height: "60vh",
    borderRadius: "15px",
    boxShadow: "rgb(69,173,236) 0px 3px 6px, rgb(69,173,236) 0px 3px 6px",
     backgroundColor:"rgb(167,168,171)",
     backgroundImage: "url()",
     backgroundPosition: "center center",
     backgroundSize: "cover",
     backgroundRepeat: "no-repeat"
  },
  InputScreenBox: { 
 display:"flex",
 alignItems: "center",
 justifyContent: "center",
  width:"90%",
  height: "8rem",
  borderRadius:"15px",
  boxShadow: "rgb(36,94,171) 0px 1px 2px 0px, rgb(36,94,171) 0px 2px 6px 2px"
 },
 InputScreen:{
 width:"100%",
height: "100%"
 },
  Box2: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width:"75%",
    flexWrap: "wrap",
    backgroundColor:"rgb(167,168,171)"
  },
  button:{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width:"70px",
    height:"70px",
    border:"1px solid",
    backgroundColor:"rgb(114,50,250)",
    marginTop:"10px",
    borderRadius:"15px",
    color:"white",
    boxShadow: "rgb(69,173,236) 0px 3px 6px, rgb(69,173,236) 0px 3px 6px",
  },
  opertorBtn:{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width:"70px",
    height:"70px",
    backgroundColor:"rgb(189,25,137)",
    marginTop:"10px",
    borderRadius:"15px",
    color:"white",
    fontSize:"20px",
    

  },
  clcttext:{
    color:"rgb(114,50,250)",
    fontSize:"30px",
    fontWeight:"bold",
  },
  LastBtn:{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width:"70px",
    height:"70px",
    border:"1px solid",
    backgroundColor:"rgb(114,50,250)",
    marginTop:"10px",
    borderRadius:"15px",
    color:"white",
    boxShadow: "rgb(69,173,236) 0px 3px 6px, rgb(69,173,236) 0px 3px 6px",
    
  },
  cardParent:{
    

  },
  productCard:{
    width: {lg:"30%",sm:'60%',xs:'95%'},
    height: {lg:"30vh",sm:"50vh",xs:"50vh"},
    display: "flex",
    alignItems: "center",
    justifyContent: "space-evenly",
    flexDirection: "column",
    borderRadius: "10px",
    margin: "15px",
    border:"1px solid rgb(40,116,240)",
    boxShadow: {lg:"rgba(0, 0, 0, 0.35) 0px 5px 15px",sm:"rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",xs:"rgba(0, 0, 0, 0.35) 0px 5px 15px"},
    // boxShadow: "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px"

  },
  nav:{
    backgroundColor:'rgb(40,116,240)',
    boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
    color:"white"
  },
  paginationCard:{
    // position:"fixed",
    display:"flex",
    alignItems:'center',
    justifyContent: "center",
    borderRadius:"15px",
    boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
    width:{lg:"20%",sm:"60%",xs:'95%'},
    height:'5vh',
    backgroundColor:'rgb(40,116,240)',
  }
};
