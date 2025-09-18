// const {model} = require("mongoose");


// const {HoldingSchema}=require("../schemas/Holdingschemas");

// const holdingmodel=new model("holding",HoldingSchema);


// module.exports={holdingmodel};

const mongoose = require("mongoose");
const { HoldingSchema } = require("../schemas/Holdingschemas");

// ✅ Use mongoose.model() directly (NO `new`)
const Holdingmodel = mongoose.model("Holding", HoldingSchema);

// ✅ Export the model
module.exports = { Holdingmodel };
