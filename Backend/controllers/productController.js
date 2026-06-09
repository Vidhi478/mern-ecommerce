import product  from "../models/Product.js";

//create product  api

export const createProduct = async(req,res)=>{
  try{
    const newProduct = await product.create(req.body);

    res.json({
      message: "Product created successfully",
      product: newProduct
    });

  }catch(error){
    console.error(error);
    res.status(500).json({
      message: "server error"
    });
  }
};

//get product  api
export const getProducts = async (req, res) => {


    try {
        const {search, category} = req.query;

        let filter = {};

        if (search) {
            filter.title = { $regex: search, $options: 'i' }; // Case-insensitive search
        }

        if (category) {
            filter.category = category;
        }

        const products = await product.find(filter).sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

 //update product api
 export const updateProduct =async(req,res)=>{

    try{
    const updated= await product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json({
        message:'Product updated successfully',
        updated,
    })
    }catch(error){
    res.status(500).json({message:'server error',error});
    }
 }

//delete product api
 export const deleteProduct = async(req,res)=>{
    try{
 await product.findByIdAndDelete(req.params.id);
 res.json({
    message:'Product deleted successfully'
 });
    }
    catch(error){
       res.status(500).json({message:'server error ',error}); 
    }
 }