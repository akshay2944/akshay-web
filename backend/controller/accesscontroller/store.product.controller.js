import Product from "../../models/store.model/products.model.js";

const GetProducts = async (req, res) => {
  try {
    const products = await Product.find({ store: req.store._id })
      .populate("store", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    console.error("[GetProducts] Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Could not fetch products",
    });
  }
};

const CreateProduct = async (req, res) => {
  try {
    const { name, description, price, barcode } = req.body;
    const productPrice = Number(price);

    if (
      !name ||
      !description ||
      price === undefined ||
      price === "" ||
      !Number.isFinite(productPrice) ||
      productPrice < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a name, description, and valid price",
      });
    }

    const product = await Product.create({
      name,
      description,
      price: productPrice,
      barcode,
      store: req.store._id,
    });

    return res.status(201).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("[CreateProduct] Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Could not create product",
    });
  }
};

export { GetProducts, CreateProduct };