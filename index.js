const express = require("express");
const app = express();  

app.get("/",(req, res)=>{
  res.status(200);
  res.set('Content-Type','applicaton/json');
    res.json(
      {
        name: "Seenivasulu",
        tech:  "Flutter Developer",
        number: "709457649714",
        age: 27 ,
        exp:5
           }
    );
});
var PORT = 3000;

app.listen(PORT,()=>{
  console.log(`Server running at http://localhost:${PORT}`);

});