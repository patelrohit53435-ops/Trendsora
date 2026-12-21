import productModel from "../models/productModel.js";
import categoryModel from "../models/categoryModel.js";

// Add Product
export const createProductController = async (req, res) => {
  try {
    const { name, description, price, category, quantity } = req.body;
    const categoryExists = await categoryModel.findById(category);

if (!categoryExists) {
  return res.status(404).send({
    success: false,
    message: "Category not found",
  });
}

const image = req.file ? `/uploads/${req.file.filename}` : "";

    if (!name || !description || !price || !category || !quantity || !image) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    const product = await productModel.create({
      name,
      description,
      price,
      category,
      quantity,
      image,
    });

    res.status(201).send({
      success: true,
      message: "Product added successfully",
      product,
    });

  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error adding product",
      error: error.message,
    });
  }
};

// Get All Products
export const getAllProductsController = async (req, res) => {
  try {
    const products = await productModel.find({}).populate("category");

    res.status(200).send({
      success: true,
      message: "All products fetched successfully",
      products,
    });

  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error fetching products",
      error: error.message,
    });
  }
};

// Delete Product
export const deleteProductController = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Product deleted successfully",
    });

  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error deleting product",
      error: error.message,
    });
  }
};

// Update Product controller
export const updateProductController = async (req, res) => {
  try {
    const { name, description, price, category, quantity } = req.body;
    const categoryExists = await categoryModel.findById(category);

if (!categoryExists) {
  return res.status(404).send({
    success: false,
    message: "Category not found",
  });
}

    const image = req.file
      ? `/uploads/${req.file.filename}`
      : req.body.image;

    const product = await productModel.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        price,
        category,
        quantity,
        ...(image && { image }),
      },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Product updated successfully",
      product,
    });

  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error updating product",
      error: error.message,
    });
  }
};