const {model} = require("mongoose");


const { OrdersSchemas} = require("../schemas/OrdersSchema");

const Ordersmodel=new model("order",OrdersSchemas);


module.exports={Ordersmodel};